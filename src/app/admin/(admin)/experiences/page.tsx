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
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  collection,
  doc,
  deleteDoc,
  addDoc,
  updateDoc
} from 'firebase/firestore';
import { useCollection, useFirestore } from '@/firebase';
import { useMemoFirebase } from '@/firebase/provider';
import type { Experience } from '@/types/experience';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';

export default function AdminExperiencesPage() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    const { toast } = useToast();
    const firestore = useFirestore();

    const experiencesCollectionRef = useMemoFirebase(
        () => (firestore ? collection(firestore, 'experiences') : null),
        [firestore]
    );
    const { data: experiences, isLoading, error } = useCollection<Experience>(experiencesCollectionRef);

    const resetForm = () => {
        setEditingExperience(null);
        setTitle('');
        setDescription('');
        setImageUrl('');
    };

    const handleOpenDialog = (experience: Experience | null = null) => {
        if (experience) {
            setEditingExperience(experience);
            setTitle(experience.title);
            setDescription(experience.description);
            setImageUrl(experience.imageUrl || '');
        } else {
            resetForm();
        }
        setIsDialogOpen(true);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !description) {
            toast({ variant: 'destructive', title: 'Missing Fields', description: 'Please fill out all required fields.' });
            return;
        }

        const experienceData:Omit<Experience, 'id'> = {
            title,
            description,
            imageUrl: imageUrl,
        };
        
        await saveExperienceData(experienceData);
    };

    const saveExperienceData = async (experienceData: Omit<Experience, 'id'>) => {
        if (!firestore) return;
        try {
            if (editingExperience) {
                const experienceDocRef = doc(firestore, 'experiences', editingExperience.id);
                await updateDoc(experienceDocRef, experienceData);
                toast({ title: 'Experience Updated', description: `${experienceData.title} has been updated.` });
            } else {
                await addDoc(collection(firestore, 'experiences'), experienceData);
                toast({ title: 'Experience Added', description: `${experienceData.title} has been created.` });
            }
            setIsDialogOpen(false);
            resetForm();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.message });
        }
    };

    const handleDeleteExperience = async (experience: Experience) => {
        if (!confirm(`Are you sure you want to delete "${experience.title}"?`)) return;
        if (!firestore) return;
        try {
            await deleteDoc(doc(firestore, 'experiences', experience.id));
            toast({ title: 'Experience Deleted', description: `${experience.title} has been removed.` });
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error Deleting Experience', description: error.message });
        }
    };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Manage Experiences</h1>
        <Dialog open={isDialogOpen} onOpenChange={(isOpen) => {
            setIsDialogOpen(isOpen);
            if (!isOpen) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add New Experience
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <form onSubmit={handleFormSubmit}>
              <DialogHeader>
                <DialogTitle>{editingExperience ? 'Edit Experience' : 'Add New Experience'}</DialogTitle>
                <DialogDescription>
                  {editingExperience ? 'Update the details for this experience.' : 'Fill in the details for the new experience.'}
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
                  <Label htmlFor="imageUrl" className="text-right">Image URL</Label>
                  <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="col-span-3" placeholder="https://example.com/image.png" />
                </div>
                 {imageUrl && imageUrl.startsWith('http') && (
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Image Preview</Label>
                        <div className="col-span-3">
                            <Image src={imageUrl} alt={title} width={100} height={100} className="rounded-md object-cover"/>
                        </div>
                    </div>
                 )}
              </div>
              <DialogFooter>
                <Button type="submit">Save Experience</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Experience List</CardTitle>
          <CardDescription>A list of all experiences available at the hotel.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">Loading...</TableCell>
                  </TableRow>
                )}
                {error && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-destructive">Error: {error.message}</TableCell>
                  </TableRow>
                )}
                {!isLoading && experiences?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">No experiences found. Add one to get started.</TableCell>
                  </TableRow>
                )}
                {experiences?.map((experience) => (
                  <TableRow key={experience.id}>
                    <TableCell>
                        {experience.imageUrl ? <Image src={experience.imageUrl} alt={experience.title} width={64} height={64} className="rounded-md object-cover h-16 w-16" /> : <div className="h-16 w-16 bg-muted rounded-md flex items-center justify-center text-xs text-muted-foreground">No Image</div>}
                    </TableCell>
                    <TableCell className="font-medium">{experience.title}</TableCell>
                    <TableCell className="max-w-[300px] truncate">{experience.description}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(experience)} className="text-muted-foreground hover:text-primary">
                            <Edit className="h-4 w-4" />
                            <span className="sr-only">Edit Experience</span>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteExperience(experience)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete Experience</span>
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

    