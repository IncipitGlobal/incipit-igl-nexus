
-- Create enum for user roles
CREATE TYPE public.user_role AS ENUM ('professional', 'consumer', 'admin');

-- Create enum for organization member roles
CREATE TYPE public.organization_role AS ENUM ('owner', 'admin', 'marketing', 'legal', 'project_manager', 'content_creator', 'member');

-- Create enum for invitation status
CREATE TYPE public.invitation_status AS ENUM ('pending', 'accepted', 'rejected', 'expired');

-- Create profiles table (extends auth.users)
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  avatar_url TEXT,
  user_role user_role NOT NULL DEFAULT 'consumer',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create organizations table for professional users
CREATE TABLE public.organizations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  industry TEXT,
  website_url TEXT,
  logo_url TEXT,
  team_size TEXT,
  created_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create organization members table for team management
CREATE TABLE public.organization_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role organization_role NOT NULL DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(organization_id, user_id)
);

-- Create user invitations table
CREATE TABLE public.user_invitations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role organization_role NOT NULL DEFAULT 'member',
  invited_by UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status invitation_status NOT NULL DEFAULT 'pending',
  token TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create consumer preferences table
CREATE TABLE public.consumer_preferences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  interests TEXT[],
  followed_brands UUID[],
  notifications_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consumer_preferences ENABLE ROW LEVEL SECURITY;

-- Create function to check if user has specific role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role user_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = _user_id
      AND user_role = _role
  )
$$;

-- Create function to check if user is organization member
CREATE OR REPLACE FUNCTION public.is_organization_member(_user_id UUID, _org_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.organization_members
    WHERE user_id = _user_id
      AND organization_id = _org_id
  )
$$;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile" 
  ON public.profiles 
  FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles 
  FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles 
  FOR INSERT 
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" 
  ON public.profiles 
  FOR SELECT 
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for organizations
CREATE POLICY "Organization members can view their organization" 
  ON public.organizations 
  FOR SELECT 
  USING (public.is_organization_member(auth.uid(), id) OR created_by = auth.uid());

CREATE POLICY "Organization owners can update their organization" 
  ON public.organizations 
  FOR UPDATE 
  USING (created_by = auth.uid());

CREATE POLICY "Professional users can create organizations" 
  ON public.organizations 
  FOR INSERT 
  WITH CHECK (public.has_role(auth.uid(), 'professional') AND created_by = auth.uid());

CREATE POLICY "Admins can view all organizations" 
  ON public.organizations 
  FOR SELECT 
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for organization members
CREATE POLICY "Organization members can view team members" 
  ON public.organization_members 
  FOR SELECT 
  USING (public.is_organization_member(auth.uid(), organization_id));

CREATE POLICY "Organization owners can manage members" 
  ON public.organization_members 
  FOR ALL 
  USING (
    EXISTS (
      SELECT 1 
      FROM public.organizations 
      WHERE id = organization_id 
        AND created_by = auth.uid()
    )
  );

CREATE POLICY "Users can view their own memberships" 
  ON public.organization_members 
  FOR SELECT 
  USING (user_id = auth.uid());

-- RLS Policies for user invitations
CREATE POLICY "Organization owners can manage invitations" 
  ON public.user_invitations 
  FOR ALL 
  USING (
    EXISTS (
      SELECT 1 
      FROM public.organizations 
      WHERE id = organization_id 
        AND created_by = auth.uid()
    )
  );

CREATE POLICY "Invited users can view their invitations" 
  ON public.user_invitations 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 
      FROM auth.users 
      WHERE id = auth.uid() 
        AND email = user_invitations.email
    )
  );

-- RLS Policies for consumer preferences
CREATE POLICY "Users can manage their own preferences" 
  ON public.consumer_preferences 
  FOR ALL 
  USING (user_id = auth.uid());

-- Create trigger function to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, user_role)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name',
    COALESCE((new.raw_user_meta_data ->> 'user_role')::user_role, 'consumer')
  );
  
  -- If it's a consumer, create preferences
  IF COALESCE((new.raw_user_meta_data ->> 'user_role')::user_role, 'consumer') = 'consumer' THEN
    INSERT INTO public.consumer_preferences (user_id)
    VALUES (new.id);
  END IF;
  
  RETURN new;
END;
$$;

-- Trigger to auto-create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Add updated_at triggers
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.user_invitations FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
CREATE TRIGGER handle_updated_at BEFORE UPDATE ON public.consumer_preferences FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
