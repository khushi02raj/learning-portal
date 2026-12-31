import { Archive } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useArchiveCourseMutation } from "@/store/services/coursesApi";

function ArchiveCourseButton({ course }) {
  const [archiveCourse, { isLoading }] = useArchiveCourseMutation();

  const handleArchive = async () => {
    try {
      await archiveCourse(course._id).unwrap();
      toast.success(`"${course.title}" archived`);
    } catch (err) {
      toast.error(err?.data?.message || "Could not archive the course");
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          disabled={isLoading}
          aria-label={`Archive ${course.title}`}
        >
          <Archive />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive this course?</AlertDialogTitle>
          <AlertDialogDescription>
            "{course.title}" will be hidden from everyone. Its data is kept.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleArchive}>
            Archive
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ArchiveCourseButton;
