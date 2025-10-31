import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Database, FileSpreadsheet } from "lucide-react";

const connectionTypes = [
  {
    icon: Upload,
    title: "Upload CSV",
    description: "Connect a local Comma-Separated Values file.",
    hint: "csv file"
  },
  {
    icon: FileSpreadsheet,
    title: "Upload Excel",
    description: "Connect a local XLSX or XLS file.",
    hint: "excel document"
  },
  {
    icon: Database,
    title: "Connect Database",
    description: "Connect directly to a PostgreSQL or MySQL database.",
    hint: "database server"
  },
];

export default function DataSourcesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Data Sources
        </h1>
        <Button>
          New Connection
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {connectionTypes.map((conn) => (
          <Card key={conn.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start gap-4">
                <conn.icon className="h-10 w-10 text-primary" aria-hidden="true" />
                <div>
                  <CardTitle>{conn.title}</CardTitle>
                  <CardDescription>{conn.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button variant="outline" className="w-full">
                Connect
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
