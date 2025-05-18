
import React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Contract, Download, Copy, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface AgreementReviewProps {
  formData: any;
  onGenerate: () => void;
}

const AgreementReview: React.FC<AgreementReviewProps> = ({ formData, onGenerate }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Review & Generate Agreement</h3>
      <p className="text-sm text-gray-500">
        Review all details before generating your agreement documents.
      </p>
      
      <Tabs defaultValue="summary">
        <TabsList className="w-full mb-4">
          <TabsTrigger value="summary" className="flex-1">Summary</TabsTrigger>
          <TabsTrigger value="general" className="flex-1">General</TabsTrigger>
          <TabsTrigger value="partnership" className="flex-1">Partnership</TabsTrigger>
          <TabsTrigger value="allocation" className="flex-1">Allocation</TabsTrigger>
          <TabsTrigger value="rights" className="flex-1">Rights</TabsTrigger>
        </TabsList>
        
        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <h4 className="text-base font-medium mb-3">IP Agreement Summary</h4>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">IP Name</span>
                  <span className="font-medium">{formData.general.ipName}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Type</span>
                  <span>
                    <Badge variant="outline">{formData.general.ipType || "Not specified"}</Badge>
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Primary Owner</span>
                  <span>{formData.general.primaryOwner}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Token Supply</span>
                  <span>{formData.general.totalTokenSupply || "Not specified"}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Co-Branded</span>
                  <Badge variant={formData.partnership.isCobranded ? "default" : "outline"}>
                    {formData.partnership.isCobranded ? "Yes" : "No"}
                  </Badge>
                </div>
                {formData.partnership.isCobranded && (
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span className="text-gray-500">Partners</span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {formData.partnership.cobrands.map((partner: string) => (
                        <Badge key={partner} variant="secondary">{partner}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Voting Rights</span>
                  <span>{formData.rights.votingRights.length} entities</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-500">Terms Accepted</span>
                  <Badge variant={formData.reporting.termsAccepted ? "success" : "destructive"}>
                    {formData.reporting.termsAccepted ? "Yes" : "No"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={onGenerate} className="bg-purple-600 hover:bg-purple-700 flex-1">
              <Contract className="mr-2 h-4 w-4" /> Generate Agreement
            </Button>
            
            <div className="flex gap-2 sm:flex-row">
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Download className="mr-2 h-4 w-4" /> Save Draft
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Printer className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="general">
          <Card>
            <CardContent className="pt-6">
              <h4 className="text-base font-medium mb-3">General Information</h4>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">IP Name</dt>
                  <dd className="mt-1">{formData.general.ipName}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Country</dt>
                  <dd className="mt-1">{formData.general.country}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">IP Type</dt>
                  <dd className="mt-1">{formData.general.ipType}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Primary Owner</dt>
                  <dd className="mt-1">{formData.general.primaryOwner}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Token Symbol</dt>
                  <dd className="mt-1">{formData.general.tokenSymbol}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Total Token Supply</dt>
                  <dd className="mt-1">{formData.general.totalTokenSupply}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Token Expiry</dt>
                  <dd className="mt-1">
                    {formData.general.hasExpiry 
                      ? (formData.general.tokenExpiry ? new Date(formData.general.tokenExpiry).toLocaleDateString() : "Set but not specified") 
                      : "No expiry"
                    }
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="partnership">
          <Card>
            <CardContent className="pt-6">
              <h4 className="text-base font-medium mb-3">Partnership Details</h4>
              {formData.partnership.isCobranded ? (
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Co-Brand Partners</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {formData.partnership.cobrands.map((partner: string) => (
                        <Badge key={partner} variant="secondary">{partner}</Badge>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Contribution Types</dt>
                    <dd className="mt-1 flex flex-wrap gap-1">
                      {formData.partnership.contributionTypes.map((type: string) => (
                        <Badge key={type}>{type}</Badge>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Contribution Description</dt>
                    <dd className="mt-1 p-3 bg-muted rounded-md text-sm">
                      {formData.partnership.contributionDescription || "Not provided"}
                    </dd>
                  </div>
                </dl>
              ) : (
                <p className="text-center py-6 text-muted-foreground">
                  This is not configured as a co-branded IP.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="allocation">
          <Card>
            <CardContent className="pt-6">
              <h4 className="text-base font-medium mb-3">Token Allocation</h4>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500 mb-2">Brand Allocations</dt>
                  <dd className="mt-1">
                    <div className="rounded-md border overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-4 py-2 text-left">Brand</th>
                            <th className="px-4 py-2 text-right">Token %</th>
                          </tr>
                        </thead>
                        <tbody>
                          {formData.allocation.brandAllocations.map((allocation: any, i: number) => (
                            <tr key={`alloc-${i}`} className="border-t">
                              <td className="px-4 py-2">{allocation.brand}</td>
                              <td className="px-4 py-2 text-right">{allocation.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 mb-2">Revenue Shares</dt>
                  <dd className="mt-1">
                    <div className="rounded-md border overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-4 py-2 text-left">Brand</th>
                            <th className="px-4 py-2 text-right">Revenue %</th>
                          </tr>
                        </thead>
                        <tbody>
                          {formData.allocation.revenueShares.map((share: any, i: number) => (
                            <tr key={`rev-${i}`} className="border-t">
                              <td className="px-4 py-2">{share.brand}</td>
                              <td className="px-4 py-2 text-right">{share.percentage}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </dd>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Payout Trigger</dt>
                    <dd className="mt-1 capitalize">{formData.allocation.payoutTrigger}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Tax Handling Entity</dt>
                    <dd className="mt-1">{formData.allocation.taxHandlingEntity || "Not specified"}</dd>
                  </div>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500">Revenue Stream Types</dt>
                  <dd className="mt-1 flex flex-wrap gap-1">
                    {formData.allocation.revenueStreamTypes.map((type: string) => (
                      <Badge key={type} variant="outline">{type}</Badge>
                    ))}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500">Token Transfers</dt>
                  <dd className="mt-1">
                    {formData.allocation.canTokensBeResold ? (
                      <>
                        <Badge className="mb-2">Resale Allowed</Badge>
                        {formData.allocation.transferConditions && (
                          <p className="text-sm mt-1">
                            Conditions: {formData.allocation.transferConditions}
                          </p>
                        )}
                      </>
                    ) : (
                      <Badge variant="outline">Not Transferable</Badge>
                    )}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="rights">
          <Card>
            <CardContent className="pt-6">
              <h4 className="text-base font-medium mb-3">Rights & Governance</h4>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Token Rights Manager</dt>
                  <dd className="mt-1 capitalize">
                    {formData.rights.tokenRightsManager?.replace(/_/g, ' ') || "Not specified"}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500">Licensing Rights Control</dt>
                  <dd className="mt-1 capitalize">
                    {formData.rights.licensingRightsControl === 'any' ? 'Any brand can license' : 
                      formData.rights.licensingRightsControl === 'joint' ? 'Joint approval only' : 
                      'Primary owner only'}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500">Branding Use Rules</dt>
                  <dd className="mt-1 p-3 bg-muted rounded-md text-sm">
                    {formData.rights.brandingUseRules || "Not specified"}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 mb-2">Voting Rights</dt>
                  <dd className="mt-1">
                    {formData.rights.votingRights.length > 0 ? (
                      <div className="rounded-md border overflow-hidden">
                        <table className="w-full text-sm">
                          <thead className="bg-muted">
                            <tr>
                              <th className="px-4 py-2 text-left">Entity</th>
                              <th className="px-4 py-2 text-right">Voting Power</th>
                            </tr>
                          </thead>
                          <tbody>
                            {formData.rights.votingRights.map((right: any, i: number) => (
                              <tr key={`vote-${i}`} className="border-t">
                                <td className="px-4 py-2">{right.entity}</td>
                                <td className="px-4 py-2 text-right">{right.votingPower}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p>No voting rights defined</p>
                    )}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500">Sublicensing</dt>
                  <dd className="mt-1">
                    {formData.rights.canBeSublicensed ? (
                      <>
                        <Badge className="mb-2">Sublicensing Allowed</Badge>
                        {formData.rights.sublicensingRules && (
                          <p className="text-sm mt-1">
                            Rules: {formData.rights.sublicensingRules}
                          </p>
                        )}
                      </>
                    ) : (
                      <Badge variant="outline">Sublicensing not allowed</Badge>
                    )}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AgreementReview;
