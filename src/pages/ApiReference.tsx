
import React from "react";
import { Code, Copy, ExternalLink, Book, FileJson, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

const ApiReference = () => {
  const copyCodeToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    // In a real app, show a toast or indicator
    console.log("Copied to clipboard");
  };

  const apiEndpointGroups = [
    {
      name: "Authentication",
      endpoints: [
        { 
          method: "POST", 
          path: "/api/v1/auth/token", 
          description: "Generate an API access token",
          parameters: [
            { name: "client_id", type: "string", description: "Your API client ID" },
            { name: "client_secret", type: "string", description: "Your API client secret" }
          ]
        },
        { 
          method: "DELETE", 
          path: "/api/v1/auth/token", 
          description: "Revoke an API access token",
          parameters: [
            { name: "token", type: "string", description: "The token to revoke" }
          ]
        }
      ]
    },
    {
      name: "IP Registry",
      endpoints: [
        { 
          method: "GET", 
          path: "/api/v1/registry/assets", 
          description: "List all IP assets",
          parameters: [
            { name: "page", type: "integer", description: "Page number" },
            { name: "limit", type: "integer", description: "Number of results per page" },
            { name: "type", type: "string", description: "Filter by IP type" }
          ]
        },
        { 
          method: "POST", 
          path: "/api/v1/registry/assets", 
          description: "Register a new IP asset",
          parameters: [
            { name: "name", type: "string", description: "Name of the IP asset" },
            { name: "description", type: "string", description: "Description of the IP asset" },
            { name: "type", type: "string", description: "Type of IP (e.g., 'creative', 'business')" },
            { name: "files", type: "array", description: "Array of file objects to upload" }
          ]
        },
        { 
          method: "GET", 
          path: "/api/v1/registry/assets/{asset_id}", 
          description: "Get details of a specific IP asset",
          parameters: [
            { name: "asset_id", type: "string", description: "Unique identifier of the IP asset" }
          ]
        }
      ]
    },
    {
      name: "Licensing",
      endpoints: [
        { 
          method: "POST", 
          path: "/api/v1/licenses", 
          description: "Create a new license agreement",
          parameters: [
            { name: "asset_id", type: "string", description: "IP asset to license" },
            { name: "licensee_id", type: "string", description: "User ID of the licensee" },
            { name: "terms", type: "object", description: "License terms and conditions" },
            { name: "start_date", type: "string", description: "License start date (ISO 8601)" },
            { name: "end_date", type: "string", description: "License end date (ISO 8601)" }
          ]
        },
        { 
          method: "GET", 
          path: "/api/v1/licenses/{license_id}", 
          description: "Get details of a specific license",
          parameters: [
            { name: "license_id", type: "string", description: "Unique identifier of the license" }
          ]
        }
      ]
    },
    {
      name: "Tokenization",
      endpoints: [
        { 
          method: "POST", 
          path: "/api/v1/tokens", 
          description: "Tokenize an IP asset",
          parameters: [
            { name: "asset_id", type: "string", description: "IP asset to tokenize" },
            { name: "supply", type: "integer", description: "Total supply of tokens" },
            { name: "price", type: "number", description: "Initial token price in IGL" }
          ]
        },
        { 
          method: "GET", 
          path: "/api/v1/tokens/{token_id}/transactions", 
          description: "Get transaction history for a token",
          parameters: [
            { name: "token_id", type: "string", description: "Unique identifier of the token" }
          ]
        }
      ]
    }
  ];

  const codeExamples = {
    node: `const fetch = require('node-fetch');

async function getIPAssets() {
  const response = await fetch('https://api.incipitglobal.com/api/v1/registry/assets', {
    headers: {
      'Authorization': 'Bearer YOUR_API_TOKEN',
      'Content-Type': 'application/json'
    }
  });
  
  const data = await response.json();
  console.log(data);
}

getIPAssets();`,

    python: `import requests

def get_ip_assets():
    headers = {
        'Authorization': 'Bearer YOUR_API_TOKEN',
        'Content-Type': 'application/json'
    }
    
    response = requests.get('https://api.incipitglobal.com/api/v1/registry/assets', headers=headers)
    data = response.json()
    print(data)

get_ip_assets()`,

    curl: `curl -X GET "https://api.incipitglobal.com/api/v1/registry/assets" \\
  -H "Authorization: Bearer YOUR_API_TOKEN" \\
  -H "Content-Type: application/json"`
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">API Reference</h1>
            <p className="text-lg text-gray-600 mb-6">
              Comprehensive documentation for the Incipit Global API. Integrate our services into your applications.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-igl-purple hover:bg-igl-purple/90">
                Register for API Access
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Book size={18} />
                Developer Guides
              </Button>
            </div>
          </div>
          
          {/* API Base URL */}
          <div className="bg-gray-100 rounded-lg p-6 mb-12">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-medium">API Base URL</h2>
                <div className="mt-2 flex items-center">
                  <code className="bg-white px-3 py-1 rounded border text-igl-purple">
                    https://api.incipitglobal.com
                  </code>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="ml-2"
                    onClick={() => copyCodeToClipboard("https://api.incipitglobal.com")}
                  >
                    <Copy size={16} />
                  </Button>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  API Status: Operational
                </span>
              </div>
            </div>
          </div>
          
          {/* Code Examples */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Code Examples</h2>
            
            <Tabs defaultValue="node" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="node">Node.js</TabsTrigger>
                <TabsTrigger value="python">Python</TabsTrigger>
                <TabsTrigger value="curl">cURL</TabsTrigger>
              </TabsList>
              
              {Object.keys(codeExamples).map((language) => (
                <TabsContent key={language} value={language} className="relative">
                  <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm leading-relaxed overflow-x-auto">
                    <pre>{codeExamples[language]}</pre>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="absolute top-2 right-2 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700"
                    onClick={() => copyCodeToClipboard(codeExamples[language])}
                  >
                    <Copy size={16} />
                  </Button>
                </TabsContent>
              ))}
            </Tabs>
            
            <div className="mt-4 flex items-center">
              <span className="text-sm text-gray-600">Need more examples?</span>
              <Button variant="link" className="text-igl-purple">
                View GitHub Repository <ExternalLink size={14} className="ml-1" />
              </Button>
            </div>
          </div>
          
          {/* Endpoint Reference */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">API Endpoints</h2>
              
              <div className="relative w-64">
                <Input 
                  type="text" 
                  placeholder="Search endpoints..." 
                  className="pr-8"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400" size={16} />
              </div>
            </div>
            
            <div className="space-y-8">
              {apiEndpointGroups.map((group) => (
                <div key={group.name} className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b">
                    <h3 className="text-lg font-semibold">{group.name} Endpoints</h3>
                  </div>
                  
                  <div className="divide-y">
                    {group.endpoints.map((endpoint, index) => (
                      <div key={index} className="p-6">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center mb-2">
                              <span className={`inline-block px-2 py-1 text-xs font-medium rounded mr-2 ${
                                endpoint.method === 'GET' 
                                  ? 'bg-blue-100 text-blue-700' 
                                  : endpoint.method === 'POST'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                              }`}>
                                {endpoint.method}
                              </span>
                              <code className="text-sm text-igl-purple font-mono">{endpoint.path}</code>
                            </div>
                            <p className="text-gray-600 mb-4">{endpoint.description}</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <FileJson size={16} className="mr-1" /> Response
                          </Button>
                        </div>
                        
                        {endpoint.parameters && endpoint.parameters.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2">Parameters</h4>
                            <div className="bg-gray-50 rounded overflow-hidden">
                              <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                  <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                  {endpoint.parameters.map((param, idx) => (
                                    <tr key={idx}>
                                      <td className="px-4 py-2 text-sm font-mono">{param.name}</td>
                                      <td className="px-4 py-2 text-sm">{param.type}</td>
                                      <td className="px-4 py-2 text-sm text-gray-600">{param.description}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* API SDK & Resources */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-start mb-4">
                  <Code className="text-igl-purple mr-3" size={24} />
                  <h2 className="text-xl font-bold">SDK Libraries</h2>
                </div>
                <p className="text-gray-700 mb-4">
                  Use our official client libraries to integrate with the Incipit Global API quickly and reliably.
                </p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <div className="bg-blue-500 w-6 h-6 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">JS</span>
                    </div>
                    JavaScript/Node.js SDK
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <div className="bg-blue-700 w-6 h-6 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">PY</span>
                    </div>
                    Python SDK
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <div className="bg-blue-900 w-6 h-6 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-xs font-bold">JA</span>
                    </div>
                    Java SDK
                  </Button>
                </div>
              </div>
              
              <div>
                <div className="flex items-start mb-4">
                  <Book className="text-igl-purple mr-3" size={24} />
                  <h2 className="text-xl font-bold">Additional Resources</h2>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">Webhooks Guide</h3>
                      <p className="text-sm text-gray-600">Set up real-time event notifications</p>
                    </div>
                    <ExternalLink size={18} className="text-gray-400" />
                  </div>
                  <div className="bg-white rounded p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">Rate Limiting</h3>
                      <p className="text-sm text-gray-600">Understanding API usage limits</p>
                    </div>
                    <ExternalLink size={18} className="text-gray-400" />
                  </div>
                  <div className="bg-white rounded p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">Authentication</h3>
                      <p className="text-sm text-gray-600">Secure API access methods</p>
                    </div>
                    <ExternalLink size={18} className="text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

// Helper component for search icon
const Search = ({ className, size }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

export default ApiReference;
