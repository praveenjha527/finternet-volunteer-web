/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  ArrowUpDown,
  User,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowLeft,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { generateMockUsers } from "@/lib/mock-data";
import Link from "next/link";

export default function VpaDirectory() {
  const [users, setUsers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [stats] = useState({
    tps: 11000,
    totalTransactions: 1458976,
    avgAmount: 750,
    intershardsPercent: 15,
    memoryUtilization: 68,
    cpuUtilization: 72,
    concurrencyLevel: 8500,
    latency: 35,
    diskIO: 320,
    networkUsage: 450,
    uptime: 168,
  });

  // Load mock users
  useEffect(() => {
    const mockUsers = generateMockUsers(100);
    setUsers(mockUsers);
  }, []);

  // Filter users based on search query
  const filteredUsers = users
    .filter((user) => {
      if (!searchQuery) return true;

      return (
        user.vpa.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role.toLowerCase().includes(searchQuery.toLowerCase())
      );
    })
    .filter((user) => {
      if (filter === "all") return true;
      return user.status === filter;
    });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar stats={stats} />

      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <header className="mb-6">
            <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Link href="/">
                  <Button variant="ghost" size="icon" className="mr-2">
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </Link>
                <div>
                  <h1 className="font-bold text-gray-900 text-3xl">
                    VPA Directory
                  </h1>
                  <p className="mt-1 text-gray-500">
                    Manage and view all Finternet VPA accounts
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="default" size="sm">
                  <User className="mr-2 w-4 h-4" />
                  Add New VPA
                </Button>
              </div>
            </div>

            <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
              <div className="relative col-span-2">
                <Search className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2 transform" />
                <Input
                  className="pl-10 border-gray-200"
                  placeholder="Search by name, VPA, role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 border-gray-200">
                  <Filter className="mr-2 w-4 h-4 text-gray-500" />
                  Filter
                </Button>
                <Button variant="outline" className="flex-1 border-gray-200">
                  <ArrowUpDown className="mr-2 w-4 h-4 text-gray-500" />
                  Sort
                </Button>
              </div>
            </div>
          </header>

          <div className="gap-6 grid grid-cols-1">
            <div className="gap-4 grid grid-cols-1 md:grid-cols-4 mb-6">
              <Card className="bg-white">
                <CardContent className="flex items-center p-4">
                  <div className="bg-blue-100 mr-4 p-3 rounded-lg">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Total VPAs</div>
                    <div className="font-bold text-gray-900 text-2xl">
                      {users.length.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="flex items-center p-4">
                  <div className="bg-green-100 mr-4 p-3 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Active</div>
                    <div className="font-bold text-gray-900 text-2xl">
                      {users
                        .filter((u) => u.status === "active")
                        .length.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="flex items-center p-4">
                  <div className="bg-amber-100 mr-4 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Pending</div>
                    <div className="font-bold text-gray-900 text-2xl">
                      {users
                        .filter((u) => u.status === "pending")
                        .length.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardContent className="flex items-center p-4">
                  <div className="bg-red-100 mr-4 p-3 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm">Suspended</div>
                    <div className="font-bold text-gray-900 text-2xl">
                      {users
                        .filter((u) => u.status === "suspended")
                        .length.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-2 mb-4">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("all")}
                className={filter === "all" ? "bg-blue-600" : "border-gray-200"}
              >
                All
              </Button>
              <Button
                variant={filter === "active" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("active")}
                className={
                  filter === "active" ? "bg-blue-600" : "border-gray-200"
                }
              >
                Active
              </Button>
              <Button
                variant={filter === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("pending")}
                className={
                  filter === "pending" ? "bg-blue-600" : "border-gray-200"
                }
              >
                Pending
              </Button>
              <Button
                variant={filter === "suspended" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("suspended")}
                className={
                  filter === "suspended" ? "bg-blue-600" : "border-gray-200"
                }
              >
                Suspended
              </Button>
            </div>

            <Card>
              <CardHeader className="pb-2 border-b">
                <CardTitle className="font-medium text-gray-900 text-lg">
                  VPA Accounts
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>VPA</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user, index) => (
                      <TableRow key={index} className="hover:bg-gray-50">
                        <TableCell className="flex items-center gap-2 font-medium">
                          <div className="flex justify-center items-center bg-blue-100 rounded-full w-8 h-8 font-medium text-blue-600">
                            {user.name.charAt(0)}
                          </div>
                          {user.name}
                        </TableCell>
                        <TableCell>{user.vpa}</TableCell>
                        <TableCell>
                          {user.role === "admin" ? (
                            <div className="flex items-center">
                              <Shield className="mr-1 w-3.5 h-3.5 text-blue-600" />
                              <span>Admin</span>
                            </div>
                          ) : (
                            <span>{user.role}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`
                              ${
                                user.status === "active"
                                  ? "bg-green-50 text-green-700 border-green-100"
                                  : ""
                              }
                              ${
                                user.status === "pending"
                                  ? "bg-amber-50 text-amber-700 border-amber-100"
                                  : ""
                              }
                              ${
                                user.status === "suspended"
                                  ? "bg-red-50 text-red-700 border-red-100"
                                  : ""
                              }
                            `}
                          >
                            {user.status.charAt(0).toUpperCase() +
                              user.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.balance.toLocaleString()} FIN
                        </TableCell>
                        <TableCell>{user.created}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {filteredUsers.length === 0 && (
                  <div className="p-8 text-gray-500 text-center">
                    No VPA accounts found
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
