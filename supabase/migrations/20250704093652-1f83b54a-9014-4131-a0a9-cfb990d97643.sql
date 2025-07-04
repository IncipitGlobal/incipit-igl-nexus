
-- First, let's ensure the user_role enum exists with the correct values
DO $$ 
BEGIN
    -- Drop the enum if it exists and recreate it to ensure consistency
    IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        DROP TYPE user_role CASCADE;
    END IF;
    
    -- Create the user_role enum with the correct values
    CREATE TYPE user_role AS ENUM ('professional', 'consumer', 'admin');
END $$;

-- Update the profiles table to use the enum type
ALTER TABLE public.profiles 
ALTER COLUMN user_role TYPE user_role 
USING user_role::text::user_role;

-- Update the trigger function to properly handle the enum casting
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
    COALESCE((new.raw_user_meta_data->>'user_role')::user_role, 'consumer'::user_role),
    COALESCE(new.raw_user_meta_data->>'website', '')
  );
  RETURN new;
END;
$$;
