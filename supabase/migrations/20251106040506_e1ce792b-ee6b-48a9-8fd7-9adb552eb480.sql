-- Fix handle_updated_at function search path with CASCADE
DROP FUNCTION IF EXISTS public.handle_updated_at() CASCADE;

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql 
SECURITY DEFINER
SET search_path = public;

-- Recreate the triggers
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_licensor_profiles_updated_at
  BEFORE UPDATE ON public.licensor_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_licensee_profiles_updated_at
  BEFORE UPDATE ON public.licensee_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_service_provider_profiles_updated_at
  BEFORE UPDATE ON public.service_provider_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_factory_profiles_updated_at
  BEFORE UPDATE ON public.factory_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();