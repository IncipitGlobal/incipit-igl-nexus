
-- Add website field to profiles table for professionals
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS website TEXT;

-- Update the trigger function to handle website field
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, user_role, website)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'first_name', ''),
    COALESCE(new.raw_user_meta_data->>'last_name', ''),
    COALESCE(new.raw_user_meta_data->>'user_role', 'consumer'),
    COALESCE(new.raw_user_meta_data->>'website', '')
  );
  RETURN new;
END;
$$;
