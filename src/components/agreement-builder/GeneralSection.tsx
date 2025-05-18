
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { CalendarIcon, Upload } from "lucide-react";

interface GeneralSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const GeneralSection: React.FC<GeneralSectionProps> = ({ data, updateData }) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const countries = ["United States", "United Kingdom", "Canada", "Australia", "Japan", "Germany", "France", "China"];
  const ipTypes = ["Digital", "Physical", "Hybrid"];
  const owners = ["Acme Corporation", "Global Brands", "Tech Innovations", "Current User"];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...filesArray]);
      updateData({ photos: [...data.photos, ...filesArray] });
    }
  };

  const removeFile = (index: number) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);
    updateData({ photos: updatedFiles });
  };

  const generateTokenSymbol = (name: string) => {
    if (name) {
      // Generate a token symbol from the IP name (first letter of each word, uppercase)
      const symbol = name
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .substring(0, 5);
      
      updateData({ tokenSymbol: symbol });
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">IP General Information</h3>
      <p className="text-sm text-gray-500">
        Enter the basic information about your intellectual property asset.
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ipName">IP Name*</Label>
            <Input 
              id="ipName" 
              placeholder="Enter unique IP name"
              value={data.ipName}
              onChange={(e) => {
                updateData({ ipName: e.target.value });
                if (!data.tokenSymbol) {
                  generateTokenSymbol(e.target.value);
                }
              }}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="country">Country*</Label>
            <Select
              value={data.country}
              onValueChange={(value) => updateData({ country: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select country of origin" />
              </SelectTrigger>
              <SelectContent>
                {countries.map(country => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label>IP Photos</Label>
          <div className="border-2 border-dashed rounded-lg p-4 text-center">
            <input
              type="file"
              id="photo-upload"
              className="hidden"
              multiple
              accept="image/*"
              onChange={handleFileChange}
            />
            <label htmlFor="photo-upload" className="cursor-pointer">
              <div className="flex flex-col items-center space-y-2">
                <Upload className="h-8 w-8 text-gray-400" />
                <span className="text-sm text-gray-500">Click to upload or drag and drop</span>
                <span className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</span>
              </div>
            </label>
          </div>
          
          {selectedFiles.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="relative">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${index}`}
                    className="h-20 w-full object-cover rounded-md"
                  />
                  <button
                    type="button"
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center"
                    onClick={() => removeFile(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ipType">IP Type*</Label>
            <Select 
              value={data.ipType}
              onValueChange={(value) => updateData({ ipType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select IP type" />
              </SelectTrigger>
              <SelectContent>
                {ipTypes.map(type => (
                  <SelectItem key={type} value={type.toLowerCase()}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="primaryOwner">Primary Owner*</Label>
            <Select 
              value={data.primaryOwner}
              onValueChange={(value) => updateData({ primaryOwner: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select primary owner" />
              </SelectTrigger>
              <SelectContent>
                {owners.map(owner => (
                  <SelectItem key={owner} value={owner}>
                    {owner}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tokenSymbol">Token Symbol</Label>
            <Input 
              id="tokenSymbol" 
              placeholder="Auto-generated symbol"
              value={data.tokenSymbol}
              onChange={(e) => updateData({ tokenSymbol: e.target.value })}
            />
            <p className="text-xs text-gray-500">Short code for internal/token reference</p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="totalTokenSupply">Total Token Supply</Label>
            <Input 
              id="totalTokenSupply" 
              type="number" 
              placeholder="Enter amount"
              value={data.totalTokenSupply}
              onChange={(e) => updateData({ totalTokenSupply: e.target.value })}
            />
          </div>
        </div>
        
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <Switch 
              checked={data.hasExpiry}
              onCheckedChange={(checked) => updateData({ hasExpiry: checked })}
              id="expiry-toggle"
            />
            <Label htmlFor="expiry-toggle">Set token expiry date</Label>
          </div>
          
          {data.hasExpiry && (
            <div className="space-y-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {data.tokenExpiry ? (
                      format(data.tokenExpiry, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={data.tokenExpiry}
                    onSelect={(date) => updateData({ tokenExpiry: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneralSection;
