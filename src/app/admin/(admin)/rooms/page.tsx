'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  collection,
  doc,
  deleteDoc,
  addDoc,
  updateDoc
} from 'firebase/firestore';
import {
    getStorage,
    ref,
    uploadBytesResumable,
    getDownloadURL,
} from 'firebase/storage';
import { useCollection, useFirestore } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import type { Room } from '@/types/room';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';

export default function AdminRoomsPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingRoom, setEditingRoom] = useState<Room | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [roomCount, setRoomCount] = useState('');
    const [view, setView] = useState('');
    const [pricePerNight, setPricePerNight] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);

    const { toast } = useToast();
    const firestore = useFirestore();
    const storage = useMemo(() => getStorage(), []);

    const roomsCollectionRef = useMemoFirebase(
        () => (firestore ? collection(firestore, 'rooms') : null),
        [firestore]
    );
    const { data: rooms, isLoading, error } = useCollection<Room>(roomsCollectionRef);

    const resetForm = () => {
        setEditingRoom(null);
        setTitle('');
        setDescription('');
        setRoomCount('');
        setView('');
        setPricePerNight('');
        setImageFile(null);
        setUploadProgress(0);
        setIsUploading(false);
    };

    const handleOpenDialog = (room: Room | null = null) => {
        if (room) {
            setEditingRoom(room);
            setTitle(room.title);
            setDescription(room.description);
            setRoomCount(room.roomCount.toString());
            setView(room.view);
            setPricePerNight(room.pricePerNight.toString());
            // Image cannot be re-populated in file input
        } else {
            resetForm();
        }
        setIsDialogOpen(true);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !description || !roomCount || !view || !pricePerNight) {
            toast({ variant: 'destructive', title: 'Missing Fields', description: 'Please fill out all required fields.' });
            return;
        }

        const roomData:Omit<Room, 'id'> = {
            title,
            description,
            roomCount: parseInt(roomCount),
            view,
            pricePerNight: parseFloat(pricePerNight),
            imageUrl: editingRoom?.imageUrl || '',
        };

        if (imageFile) {
            setIsUploading(true);
            const storageRef = ref(storage, `rooms/${Date.now()}_${imageFile.name}`);
            const uploadTask = uploadBytesResumable(storageRef, imageFile);

            uploadTask.on('state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    setUploadProgress(progress);
                },
                (error) => {
                    console.error("Upload failed:", error);
                    toast({ variant: 'destructive', title: 'Image Upload Failed', description: error.message });
                    setIsUploading(false);
                },
                async () => {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                    roomData.imageUrl = downloadURL;
                    await saveRoomData(roomData);
                    setIsUploading(false);
                }
            );
        } else {
             await saveRoomData(roomData);
        }
    };

    const saveRoomData = async (roomData: Omit<Room, 'id'>) => {
        if (!firestore) return;
        try {
            if (editingRoom) {
                const roomDocRef = doc(firestore, 'rooms', editingRoom.id);
                await updateDoc(roomDocRef, roomData);
                toast({ title: 'Room Updated', description: `${roomData.title} has been updated.` });
            } else {
                await addDoc(collection(firestore, 'rooms'), roomData);
                toast({ title: 'Room Added', description: `${roomData.title} has been created.` });
            }
            setIsDialogOpen(false);
            resetForm();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.message });
        }
    };

    const handleDeleteRoom = async (room: Room) => {
        if (!confirm(`Are you sure you want to delete "${room.title}"?`)) return;
        if (!firestore) return;
        try {
            await deleteDoc(doc(firestore, 'rooms', room.id));
            toast({ title: 'Room Deleted', description: `${room.title} has been removed.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error Deleting Room', description: error.message });
        }
    };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Manage Rooms</h1>
        <Dialog open={isDialogOpen} onOpenChange={(isOpen) => {
            setIsDialogOpen(isOpen);
            if (!isOpen) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add New Room
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <form onSubmit={handleFormSubmit}>
              <DialogHeader>
                <DialogTitle>{editingRoom ? 'Edit Room' : 'Add New Room'}</DialogTitle>
                <DialogDescription>
                  {editingRoom ? 'Update the details for this room.' : 'Fill in the details for the new room.'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="title" className="text-right">Title</Label>
                  <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" required />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="roomCount" className="text-right">Room Count</Label>
                  <Input id="roomCount" type="number" value={roomCount} onChange={(e) => setRoomCount(e.target.value)} className="col-span-3" required />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="view" className="text-right">View</Label>
                  <Input id="view" value={view} onChange={(e) => setView(e.target.value)} className="col-span-3" required />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="pricePerNight" className="text-right">Price/Night ($)</Label>
                  <Input id="pricePerNight" type="number" step="0.01" value={pricePerNight} onChange={(e) => setPricePerNight(e.target.value)} className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="image" className="text-right">Image</Label>
                  <Input id="image" type="file" onChange={handleImageChange} className="col-span-3" accept="image/*" />
                </div>
                {isUploading && <Progress value={uploadProgress} className="col-span-4" />}
                 {editingRoom?.imageUrl && !imageFile && (
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Current Image</Label>
                        <div className="col-span-3">
                            <Image src={editingRoom.imageUrl} alt={editingRoom.title} width={100} height={100} className="rounded-md object-cover"/>
                        </div>
                    </div>
                 )}
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isUploading}>{isUploading ? 'Uploading...' : 'Save Room'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Room List</CardTitle>
          <CardDescription>A list of all rooms available in the hotel.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Price/Night</TableHead>
                  <TableHead>Room Count</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">Loading...</TableCell>
                  </TableRow>
                )}
                {error && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-destructive">Error: {error.message}</TableCell>
                  </TableRow>
                )}
                {!isLoading && rooms?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">No rooms found. Add one to get started.</TableCell>
                  </TableRow>
                )}
                {rooms?.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell>
                        {room.imageUrl ? <Image src={room.imageUrl} alt={room.title} width={64} height={64} className="rounded-md object-cover h-16 w-16" /> : <div className="h-16 w-16 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground">No Image</div>}
                    </TableCell>
                    <TableCell className="font-medium">{room.title}</TableCell>
                    <TableCell>${room.pricePerNight.toFixed(2)}</TableCell>
                    <TableCell>{room.roomCount}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(room)} className="text-muted-foreground hover:text-primary">
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit Room</span>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteRoom(room)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete Room</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
