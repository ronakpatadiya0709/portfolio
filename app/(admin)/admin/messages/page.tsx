"use client"

import { useState, useEffect } from "react"
import { Loader2, Mail, CheckCircle, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface Message {
    _id: string;
    name: string;
    email: string;
    message: string;
    read: boolean;
    createdAt: string;
}

export default function MessagesPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)

    const fetchMessages = async () => {
        try {
            const res = await fetch("/api/contact/messages")
            const data = await res.json()
            setMessages(data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMessages()
    }, [])

    const markAsRead = async (id: string) => {
        try {
            await fetch(`/api/contact/messages/${id}`, {
                method: 'PUT',
                body: JSON.stringify({ read: true })
            })
            setMessages(messages.map(m => m._id === id ? { ...m, read: true } : m))
        } catch (error) {
            console.error(error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this message?")) return;
        try {
            const res = await fetch(`/api/contact/messages/${id}`, { method: 'DELETE' })
            if (res.ok) {
                setMessages(messages.filter(m => m._id !== id))
            } else {
                const err = await res.json();
                alert(`Failed to delete: ${err.error}`);
            }
        } catch (error) {
            console.error(error)
            alert("Failed to delete message. Check console.");
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Messages</h2>
                    <p className="text-muted-foreground">Inbox from your contact form.</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Inbox</CardTitle>
                    <CardDescription>{messages.length} total messages.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>From</TableHead>
                                    <TableHead>Message</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {messages.map((msg) => (
                                    <TableRow key={msg._id} className={!msg.read ? "bg-muted/50 font-medium" : ""}>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span>{msg.name}</span>
                                                <span className="text-xs text-muted-foreground">{msg.email}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="max-w-md truncate">{msg.message}</TableCell>
                                        <TableCell>{new Date(msg.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right space-x-2">
                                            {!msg.read && (
                                                <Button variant="ghost" size="icon" onClick={() => markAsRead(msg._id)} title="Mark as Read">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                </Button>
                                            )}
                                            <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(msg._id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {messages.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center">No messages yet.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
