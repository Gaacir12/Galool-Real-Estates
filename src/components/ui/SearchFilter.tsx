import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card } from "../ui/card";
import { Search, MapPin, Home, DollarSign, Bed } from "lucide-react";

export function SearchFilter() {
  return (
    <Card className="p-6 backdrop-blur-xl bg-card/95 shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input placeholder="Location" className="pl-10" />
        </div>

        <Select>
          <SelectTrigger>
            <Home className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="house">House</SelectItem>
            <SelectItem value="office">Office</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger >
            <DollarSign className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-500k">$0 - $500k</SelectItem>
            <SelectItem value="500k-1m">$500k - $1M</SelectItem>
            <SelectItem value="1m-2m">$1M - $2M</SelectItem>
            <SelectItem value="2m+">$2M+</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <Bed className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 Bedroom</SelectItem>
            <SelectItem value="2">2 Bedrooms</SelectItem>
            <SelectItem value="3">3 Bedrooms</SelectItem>
            <SelectItem value="4+">4+ Bedrooms</SelectItem>
          </SelectContent>
        </Select>

        <Button className="bg-primary hover:bg-primary/90 w-full">
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>
    </Card>
  );
}
