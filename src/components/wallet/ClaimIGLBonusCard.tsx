import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Gift, CheckCircle2, History, Sparkles } from "lucide-react";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";

type BonusTx = {
  id: string;
  amount: number;
  created_at: string;
  description: string | null;
};

interface ClaimIGLBonusCardProps {
  /** Switch to the wallet history tab */
  onViewHistory?: () => void;
}

/**
 * Surfaces the user's automatic 1000 IGL signup bonus as a celebratory
 * "claim" card. We never double-credit — if an `initial_bonus` transaction
 * already exists we show it as already-claimed with a link to the history.
 * If for any reason the trigger didn't fire, the user gets a real one-click
 * claim that calls `credit_wallet` securely.
 */
export default function ClaimIGLBonusCard({ onViewHistory }: ClaimIGLBonusCardProps) {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(true);
  const [bonus, setBonus] = useState<BonusTx | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [justClaimed, setJustClaimed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBonus = async () => {
    if (!user?.id) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("wallet_transactions")
      .select("id, amount, created_at, description")
      .eq("user_id", user.id)
      .eq("transaction_type", "initial_bonus")
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (error) setError(error.message);
    else setBonus((data as BonusTx) ?? null);
    setLoading(false);
  };

  useEffect(() => {
    void fetchBonus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleClaim = async () => {
    if (!user?.id || bonus) return;
    setClaiming(true);
    setError(null);
    try {
      const { data, error: rpcErr } = await supabase.rpc("credit_wallet", {
        p_user_id: user.id,
        p_amount: 1000,
        p_transaction_type: "initial_bonus",
        p_description: "Welcome bonus — 1000 IGL tokens",
        p_reference_id: null,
      });
      if (rpcErr) throw rpcErr;
      const result = data as { success: boolean; error?: string };
      if (!result?.success) throw new Error(result?.error ?? "Claim failed");
      setJustClaimed(true);
      await fetchBonus();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to claim bonus");
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <Card className="border-primary/30 bg-gradient-to-r from-primary/5 to-purple-500/5">
        <CardContent className="p-5">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-full mt-3" />
          <Skeleton className="h-9 w-32 mt-4" />
        </CardContent>
      </Card>
    );
  }

  // Already claimed — celebrate + link to history
  if (bonus) {
    return (
      <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-emerald-100/40 dark:from-emerald-950/30 dark:to-emerald-900/10">
        <CardContent className="p-5 flex flex-wrap items-center gap-4 justify-between">
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="rounded-full bg-emerald-500/15 p-2.5 shrink-0">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                  {justClaimed
                    ? "1000 IGL just claimed!"
                    : "Welcome bonus already claimed"}
                </p>
                <Badge variant="outline" className="bg-white/60 text-emerald-800 border-emerald-300">
                  +{Number(bonus.amount).toLocaleString()} IGL
                </Badge>
              </div>
              <p className="text-xs text-emerald-800/80 mt-0.5">
                Credited {format(new Date(bonus.created_at), "PPP 'at' p")} ·{" "}
                {bonus.description ?? "Welcome bonus"}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onViewHistory}
            className="bg-white/80 hover:bg-white"
          >
            <History className="h-4 w-4 mr-2" /> View transaction
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Edge case: trigger didn't fire — offer a real one-click claim
  return (
    <Card className="border-primary/30 bg-gradient-to-r from-primary/10 to-purple-500/10">
      <CardContent className="p-5 flex flex-wrap items-center gap-4 justify-between">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="rounded-full bg-primary/15 p-2.5 shrink-0">
            <Gift className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold flex items-center gap-2">
              Claim your 1000 IGL welcome bonus
              <Sparkles className="h-4 w-4 text-amber-500" />
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              One-click signup reward — added straight to your wallet.
            </p>
            {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
          </div>
        </div>
        <Button onClick={handleClaim} disabled={claiming}>
          <Gift className="h-4 w-4 mr-2" />
          {claiming ? "Claiming…" : "Claim 1000 IGL"}
        </Button>
      </CardContent>
    </Card>
  );
}
