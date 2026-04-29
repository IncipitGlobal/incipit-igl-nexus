import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

type IpAsset = {
  id: string;
  title: string;
  description: string | null;
  ip_type: string;
  status: string;
  jurisdiction: string | null;
  registration_number: string | null;
  registration_date: string | null;
  categories: string[] | null;
  tags: string[] | null;
  thumbnail_url: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  owner_id: string;
};

export default function IPRegistrationReceipt() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<IpAsset | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!id) return;
      setLoading(true);
      const { data, error } = await (supabase as any)
        .from("ip_assets")
        .select(
          "id, title, description, ip_type, status, jurisdiction, registration_number, registration_date, categories, tags, thumbnail_url, metadata, created_at, owner_id",
        )
        .eq("id", id)
        .maybeSingle();
      if (!mounted) return;
      if (error) setError(error.message);
      else if (!data) setError("Certificate not found or you don't have access.");
      else setAsset(data as IpAsset);
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  const certificateNumber = asset?.registration_number ?? "—";
  const submittedAt = useMemo(
    () => (asset ? format(new Date(asset.created_at), "PPpp") : "—"),
    [asset],
  );

  const copyCert = async () => {
    if (!certificateNumber) return;
    try {
      await navigator.clipboard.writeText(certificateNumber);
      toast.success("Certificate number copied");
    } catch {
      toast.error("Clipboard not available");
    }
  };

  const downloadReceipt = () => {
    if (!asset) return;
    const payload = {
      certificate_number: asset.registration_number,
      ip_id: asset.id,
      title: asset.title,
      description: asset.description,
      ip_type: asset.ip_type,
      status: asset.status,
      jurisdiction: asset.jurisdiction,
      registration_date: asset.registration_date,
      categories: asset.categories,
      tags: asset.tags,
      submitted_at: asset.created_at,
      metadata: asset.metadata,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ip-receipt_${asset.registration_number || asset.id.slice(0, 8)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>IP Certificate Receipt</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="flex items-center gap-3 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate("/dashboard/ip-management")}
            className="rounded-full"
            aria-label="Back to IP management"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Registration Receipt</h1>
            <p className="text-sm text-gray-600">Confirmation of your IP filing</p>
          </div>
        </div>

        {loading ? (
          <Card>
            <CardContent className="p-6 space-y-3">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        ) : error ? (
          <Card>
            <CardContent className="p-6 text-center space-y-3">
              <p className="text-red-600 font-medium">{error}</p>
              <Button onClick={() => navigate("/dashboard/ip-management/create")}>
                Start a new registration
              </Button>
            </CardContent>
          </Card>
        ) : asset ? (
          <>
            <Card className="border-green-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-green-100 p-3">
                    <CheckCircle2 className="h-7 w-7 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Application submitted successfully
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Your IP filing is now in our review queue. Typical turnaround is
                      3–5 business days.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border bg-green-50 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-green-700">
                      Certificate number
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="font-mono text-lg text-green-900 truncate">
                        {certificateNumber}
                      </p>
                      <Button size="icon" variant="ghost" onClick={copyCert} aria-label="Copy">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="rounded-lg border bg-gray-50 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-600">
                      Submitted
                    </p>
                    <p className="text-sm text-gray-900 mt-1">{submittedAt}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4" /> Filing summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Title</p>
                    <p className="text-gray-900 font-medium">{asset.title}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase">IP type</p>
                    <Badge variant="secondary" className="capitalize">
                      {asset.ip_type.replace(/-/g, " ")}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Status</p>
                    <Badge
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200 capitalize"
                    >
                      {asset.status}
                    </Badge>
                  </div>
                  {asset.jurisdiction && (
                    <div>
                      <p className="text-xs text-gray-500 uppercase">Jurisdiction</p>
                      <p className="text-gray-900">{asset.jurisdiction}</p>
                    </div>
                  )}
                </div>

                {asset.description && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-1">Description</p>
                    <p className="text-gray-900 whitespace-pre-line">{asset.description}</p>
                  </div>
                )}

                {asset.categories && asset.categories.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-1">Categories</p>
                    <div className="flex flex-wrap gap-1.5">
                      {asset.categories.map((c) => (
                        <Badge key={c} variant="secondary" className="text-xs">
                          {c}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {asset.tags && asset.tags.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-1">Trademark classes</p>
                    <div className="flex flex-wrap gap-1.5">
                      {asset.tags.map((t) => (
                        <Badge key={t} variant="outline" className="text-xs">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="mt-6 border-blue-200 bg-blue-50">
              <CardContent className="p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-900">
                  <p className="font-medium">Your filing is tamper-proof</p>
                  <p className="text-blue-800">
                    We've recorded a permanent audit entry tied to this certificate. You
                    can review it any time from your IP record page.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 flex flex-wrap gap-3 justify-end">
              <Button variant="outline" onClick={downloadReceipt}>
                <Download className="h-4 w-4 mr-2" /> Download receipt (JSON)
              </Button>
              <Button asChild variant="outline">
                <Link to={`/dashboard/ip-profile/${asset.id}`}>
                  <ExternalLink className="h-4 w-4 mr-2" /> View IP record
                </Link>
              </Button>
              <Button asChild>
                <Link to="/dashboard/wallet">
                  <Sparkles className="h-4 w-4 mr-2" /> Go to wallet
                </Link>
              </Button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
