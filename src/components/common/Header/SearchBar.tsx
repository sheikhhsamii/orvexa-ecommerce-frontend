import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <div className="flex w-full max-w-md items-center rounded-full border bg-muted/50 px-4 py-2">
      <Search className="mr-2 size-4 text-muted-foreground" />
      <input
        type="search"
        placeholder="Search for products..."
        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        aria-label="Search products"
      />
    </div>
  );
}
