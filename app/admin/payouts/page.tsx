"use client";
import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const mockPayouts = [
  {
    id: "PAY-1001",
    vendor: "Tech Store",
    amount: 4250.0,
    commission: 750.0,
    netAmount: 3500.0,
    status: "pending",
    requestDate: "2024-11-20",
    orders: 15,
  },
  {
    id: "PAY-1002",
    vendor: "Fashion Hub",
    amount: 3200.0,
    commission: 576.0,
    netAmount: 2624.0,
    status: "approved",
    requestDate: "2024-11-18",
    orders: 12,
  },
  {
    id: "PAY-1003",
    vendor: "Home Essentials",
    amount: 5800.0,
    commission: 870.0,
    netAmount: 4930.0,
    status: "paid",
    requestDate: "2024-11-15",
    processedDate: "2024-11-17",
    orders: 22,
  },
  {
    id: "PAY-1004",
    vendor: "Beauty Products",
    amount: 2100.0,
    commission: 315.0,
    netAmount: 1785.0,
    status: "pending",
    requestDate: "2024-11-22",
    orders: 8,
  },
];

const statusColors = {
  pending: "secondary",
  approved: "default",
  paid: "default",
  rejected: "destructive",
} as const;

const Payouts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPayout, setSelectedPayout] = useState<
    (typeof mockPayouts)[0] | null
  >(null);

  const filteredPayouts = mockPayouts.filter((payout) => {
    const matchesSearch =
      payout.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payout.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || payout.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPending = mockPayouts
    .filter((p) => p.status === "pending")
    .reduce((sum, p) => sum + p.netAmount, 0);

  const totalPaid = mockPayouts
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.netAmount, 0);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payouts & Settlements</h1>
          <p className="text-muted-foreground">
            Manage vendor payout requests and settlements
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Pending Payouts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPending.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Paid (MTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalPaid.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Total Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockPayouts.length}</div>
            <p className="text-xs text-muted-foreground">Active requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Vendors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(mockPayouts.map((p) => p.vendor)).size}
            </div>
            <p className="text-xs text-muted-foreground">Requesting payouts</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>Payout Requests</CardTitle>
            <div className="flex gap-2">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search payouts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payout ID</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Gross Amount</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Net Payout</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayouts.map((payout) => (
                <TableRow key={payout.id}>
                  <TableCell className="font-medium">{payout.id}</TableCell>
                  <TableCell>{payout.vendor}</TableCell>
                  <TableCell>{payout.orders}</TableCell>
                  <TableCell>${payout.amount.toFixed(2)}</TableCell>
                  <TableCell className="text-destructive">
                    -${payout.commission.toFixed(2)}
                  </TableCell>
                  <TableCell className="font-bold">
                    ${payout.netAmount.toFixed(2)}
                  </TableCell>
                  <TableCell>{payout.requestDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        statusColors[payout.status as keyof typeof statusColors]
                      }
                    >
                      {payout.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {payout.status === "pending" && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedPayout(payout)}
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <XCircle className="h-4 w-4 text-red-600" />
                          </Button>
                        </>
                      )}
                      {payout.status === "approved" && (
                        <Button variant="ghost" size="icon">
                          <Clock className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={!!selectedPayout}
        onOpenChange={() => setSelectedPayout(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Payout - {selectedPayout?.id}</DialogTitle>
            <DialogDescription>
              Review and approve vendor payout request
            </DialogDescription>
          </DialogHeader>
          {selectedPayout && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">
                    Vendor
                  </h4>
                  <p className="text-lg">{selectedPayout.vendor}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">
                    Total Orders
                  </h4>
                  <p className="text-lg">{selectedPayout.orders}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">
                    Gross Amount
                  </h4>
                  <p className="text-lg">${selectedPayout.amount.toFixed(2)}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">
                    Commission
                  </h4>
                  <p className="text-lg text-destructive">
                    -${selectedPayout.commission.toFixed(2)}
                  </p>
                </div>
                <div className="col-span-2">
                  <h4 className="text-sm font-medium text-muted-foreground">
                    Net Payout
                  </h4>
                  <p className="text-2xl font-bold text-primary">
                    ${selectedPayout.netAmount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedPayout(null)}>
              Cancel
            </Button>
            <Button variant="destructive">Reject</Button>
            <Button onClick={() => setSelectedPayout(null)}>
              Approve & Process
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Payouts;
