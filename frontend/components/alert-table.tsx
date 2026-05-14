import { alerts } from "@/lib/mock-data";
import { SeverityBadge } from "@/components/severity-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AlertTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Alert Queue</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-muted-foreground">
              <tr className="border-b">
                <th className="py-3 pr-4 font-medium">Alert</th>
                <th className="py-3 pr-4 font-medium">Source</th>
                <th className="py-3 pr-4 font-medium">Asset</th>
                <th className="py-3 pr-4 font-medium">Severity</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id} className="border-b last:border-0">
                  <td className="py-4 pr-4">
                    <p className="font-medium">{alert.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{alert.id}</p>
                  </td>
                  <td className="py-4 pr-4 text-muted-foreground">{alert.source}</td>
                  <td className="py-4 pr-4">{alert.asset}</td>
                  <td className="py-4 pr-4">
                    <SeverityBadge severity={alert.severity} />
                  </td>
                  <td className="py-4 pr-4 text-muted-foreground">{alert.status}</td>
                  <td className="py-4 text-muted-foreground">{alert.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
