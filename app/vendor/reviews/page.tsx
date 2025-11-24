"use client";
import { useState } from "react";
import { Search, Star, MessageSquare, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const reviews = [
  {
    id: 1,
    product: "Wireless Headphones",
    customer: "John Doe",
    rating: 5,
    comment:
      "Excellent product! Sound quality is amazing and battery life is great.",
    date: "2024-01-15",
    verified: true,
  },
  {
    id: 2,
    product: "Smart Watch",
    customer: "Jane Smith",
    rating: 4,
    comment: "Good watch, but the battery could be better. Overall satisfied.",
    date: "2024-01-14",
    verified: true,
  },
  {
    id: 3,
    product: "Laptop Stand",
    customer: "Bob Johnson",
    rating: 3,
    comment: "It's okay, but feels a bit flimsy for the price.",
    date: "2024-01-13",
    verified: false,
  },
  {
    id: 4,
    product: "USB-C Cable",
    customer: "Alice Brown",
    rating: 5,
    comment: "Perfect cable, fast charging and durable.",
    date: "2024-01-12",
    verified: true,
  },
  {
    id: 5,
    product: "Desk Lamp",
    customer: "Charlie Wilson",
    rating: 2,
    comment: "Not as bright as expected. Disappointed.",
    date: "2024-01-11",
    verified: true,
  },
];

const Reviews = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [replyText, setReplyText] = useState("");

  const avgRating = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reviews & Ratings</h1>
        <p className="text-muted-foreground">Manage customer feedback</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <span className="text-sm font-medium">Average Rating</span>
            <Star className="h-4 w-4 text-warning fill-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating}</div>
            <p className="text-xs text-muted-foreground">Out of 5 stars</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{reviews.length}</div>
            <p className="text-xs text-muted-foreground">Total Reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">
              {reviews.filter((r) => r.rating === 5).length}
            </div>
            <p className="text-xs text-muted-foreground">5-Star Reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">
              {reviews.filter((r) => r.verified).length}
            </div>
            <p className="text-xs text-muted-foreground">Verified Purchases</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.customer}</span>
                      {review.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {review.product}
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "fill-warning text-warning"
                              : "text-muted"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">
                        {review.date}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Flag className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
                <p className="text-sm">{review.comment}</p>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Reply
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Reply to Review</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div className="rounded-lg bg-muted p-4">
                          <p className="text-sm">{review.comment}</p>
                        </div>
                        <Textarea
                          placeholder="Write your reply..."
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          rows={4}
                        />
                        <Button className="w-full">Send Reply</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reviews;
