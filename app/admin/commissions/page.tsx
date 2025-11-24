"use client";
import { useState } from "react";
import { Plus, Edit, Percent, TrendingUp } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const mockCommissions = [
  {
    id: "1",
    name: "Default Platform Commission",
    type: "global",
    rate: 15,
    appliedTo: "All vendors",
    status: "active",
  },
  {
    id: "2",
    name: "Electronics Commission",
    type: "category",
    rate: 12,
    appliedTo: "Electronics category",
    status: "active",
  },
  {
    id: "3",
    name: "Premium Vendor Rate",
    type: "vendor",
    rate: 10,
    appliedTo: "Tech Store",
    status: "active",
  },
  {
    id: "4",
    name: "Fashion Commission",
    type: "category",
    rate: 18,
    appliedTo: "Fashion category",
    status: "active",
  },
];

const mockTransactions = [
  {
    id: "T-001",
    vendor: "Tech Store",
    orderAmount: 599.99,
    commissionRate: 12,
    commissionAmount: 71.99,
    date: "2024-11-23",
  },
  {
    id: "T-002",
    vendor: "Fashion Hub",
    orderAmount: 299.99,
    commissionRate: 18,
    commissionAmount: 53.99,
    date: "2024-11-22",
  },
  {
    id: "T-003",
    vendor: "Home Essentials",
    orderAmount: 899.99,
    commissionRate: 15,
    commissionAmount: 134.99,
    date: "2024-11-21",
  },
];

const Commissions = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<
    (typeof mockCommissions)[0] | null
  >(null);

  const totalCommission = mockTransactions.reduce(
    (sum, t) => sum + t.commissionAmount,
    0
  );

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Commission Management</h1>
          <p className="text-muted-foreground">
            Configure platform commission rules and rates
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Rule
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Total Commission (MTD)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalCommission.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              +15% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Avg. Commission Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14.5%</div>
            <p className="text-xs text-muted-foreground">
              Across all categories
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCommissions.length}</div>
            <p className="text-xs text-muted-foreground">
              Commission configurations
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockTransactions.length}</div>
            <p className="text-xs text-muted-foreground">This period</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Commission Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Applied To</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCommissions.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{rule.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Percent className="h-3 w-3" />
                      <span className="font-medium">{rule.rate}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{rule.appliedTo}</TableCell>
                  <TableCell>
                    <Badge variant="default">{rule.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingRule(rule);
                        setIsDialogOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Commission Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Order Amount</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Commission</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">
                    {transaction.id}
                  </TableCell>
                  <TableCell>{transaction.vendor}</TableCell>
                  <TableCell>${transaction.orderAmount.toFixed(2)}</TableCell>
                  <TableCell>{transaction.commissionRate}%</TableCell>
                  <TableCell className="font-bold text-primary">
                    ${transaction.commissionAmount.toFixed(2)}
                  </TableCell>
                  <TableCell>{transaction.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setEditingRule(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingRule ? "Edit Commission Rule" : "Add Commission Rule"}
            </DialogTitle>
            <DialogDescription>
              Configure commission rates for specific vendors, categories, or
              globally
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="rule-name">Rule Name</Label>
              <Input
                id="rule-name"
                placeholder="e.g., Premium Vendor Rate"
                defaultValue={editingRule?.name}
              />
            </div>
            <div>
              <Label htmlFor="rule-type">Rule Type</Label>
              <Select defaultValue={editingRule?.type || "global"}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global (All vendors)</SelectItem>
                  <SelectItem value="vendor">Specific Vendor</SelectItem>
                  <SelectItem value="category">Category-based</SelectItem>
                  <SelectItem value="product">Product-based</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="rate">Commission Rate (%)</Label>
              <Input
                id="rate"
                type="number"
                placeholder="e.g., 15"
                defaultValue={editingRule?.rate}
                min="0"
                max="100"
                step="0.1"
              />
            </div>
            <div>
              <Label htmlFor="applied-to">Applied To</Label>
              <Input
                id="applied-to"
                placeholder="e.g., All vendors, Tech Store, Electronics"
                defaultValue={editingRule?.appliedTo}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsDialogOpen(false)}>
              {editingRule ? "Update" : "Create"} Rule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Commissions;
