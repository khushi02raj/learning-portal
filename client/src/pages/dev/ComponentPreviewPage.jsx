import { useState } from "react";
import { Inbox } from "lucide-react";
import { toast } from "sonner";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import FileUpload from "@/components/common/FileUpload";
import PageLoader from "@/components/common/PageLoader";
import Pagination from "@/components/common/Pagination";
import SearchInput from "@/components/common/SearchInput";
import CourseCard from "@/components/courses/CourseCard";
import EnrollmentTable from "@/components/enrollments/EnrollmentTable";
import PageHeader from "@/components/layout/PageHeader";
import LessonFormDialog from "@/components/lessons/LessonFormDialog";
import LessonViewer from "@/components/lessons/LessonViewer";
import CheckoutSummary from "@/components/orders/CheckoutSummary";
import OrderTable from "@/components/orders/OrderTable";
import QuizForm from "@/components/quizzes/QuizForm";
import QuizPlayer from "@/components/quizzes/QuizPlayer";
import QuizResult from "@/components/quizzes/QuizResult";
import CourseOutline from "@/components/courseModules/CourseOutline";
import CurriculumEditor from "@/components/courseModules/CurriculumEditor";
import ModuleFormDialog from "@/components/courseModules/ModuleFormDialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UserTable from "@/components/users/UserTable";
import { LESSON_TYPES } from "@/constants/lessons";
import { ORDER_STATUS } from "@/constants/orders";
import { ROLES } from "@/constants/roles";

const course = {
  _id: "course-1",
  title: "Advanced Mathematics",
  description: "Algebra and calculus, explained step by step with examples.",
  category: "Mathematics",
  pricing: { amount: 199900, currency: "INR" },
};

const modules = [
  {
    _id: "module-1",
    title: "Algebra",
    description: "Start here if you are new to the subject.",
    lessons: [
      {
        _id: "lesson-1",
        title: "What is algebra?",
        type: LESSON_TYPES.TEXT,
        durationMinutes: 5,
        content:
          "Algebra uses letters to stand for numbers.\n\nIf x + 2 = 5, then x = 3.",
      },
      {
        _id: "lesson-2",
        title: "Practice sheet",
        type: LESSON_TYPES.PDF,
        durationMinutes: 20,
        url: "https://example.com/practice.pdf",
      },
    ],
  },
  {
    _id: "module-2",
    title: "Calculus",
    lessons: [
      {
        _id: "lesson-3",
        title: "Introduction to limits",
        type: LESSON_TYPES.VIDEO,
        durationMinutes: 12,
        url: "https://example.com/limits.mp4",
      },
    ],
  },
];

const quiz = {
  title: "Algebra basics",
  questions: [
    { _id: "q1", text: "If x + 2 = 5, what is x?", options: ["2", "3", "5"] },
    { _id: "q2", text: "What is 4 × 6?", options: ["24", "46"] },
  ],
};

const student = { name: "Asha Verma", email: "asha@example.com" };

const enrollments = [
  { _id: "e1", student, enrolledAt: "2026-12-01", progress: 45 },
];

const orders = Object.values(ORDER_STATUS).map((status, index) => ({
  _id: status,
  student,
  course,
  amount: 199900,
  createdAt: `2026-12-0${index + 1}`,
  status,
}));

const initialUsers = [
  { _id: "u1", ...student, role: ROLES.STUDENT, isActive: true },
  {
    _id: "u2",
    name: "Ravi Kumar",
    email: "ravi@example.com",
    role: ROLES.SUPER_ADMIN,
    isActive: true,
  },
];

const lessons = modules.flatMap((courseModule) => courseModule.lessons);

function CommonPreview() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [file, setFile] = useState(null);

  return (
    <>
      <SearchInput label="Search courses" value={search} onChange={setSearch} />
      <Pagination page={page} totalPages={3} onPageChange={setPage} />
      <FileUpload
        id="preview-file"
        label="Choose a thumbnail"
        hint="PNG or JPG"
        accept="image/png,image/jpeg"
        file={file}
        onSelect={setFile}
      />
      <ConfirmDialog
        trigger={<Button variant="outline">Open confirm dialog</Button>}
        title="Publish this course?"
        description="Students will be able to see it."
        confirmLabel="Publish"
        onConfirm={() => toast.success("Confirmed")}
      />
      <EmptyState
        icon={Inbox}
        title="No results"
        description="Try a different search."
      />
      <ErrorState onRetry={() => toast("Retry clicked")} />
      <PageLoader />
    </>
  );
}

function CurriculumPreview() {
  const [moduleDialog, setModuleDialog] = useState({ open: false });
  const [lessonDialog, setLessonDialog] = useState({ open: false });

  return (
    <>
      <CurriculumEditor
        modules={modules}
        onAddModule={() => setModuleDialog({ open: true })}
        onEditModule={(courseModule) =>
          setModuleDialog({ open: true, courseModule })
        }
        onMoveModule={(courseModule, direction) =>
          toast(`Move ${courseModule.title} ${direction}`)
        }
        onDeleteModule={(courseModule) => toast(`Delete ${courseModule.title}`)}
        onAddLesson={() => setLessonDialog({ open: true })}
        onEditLesson={(lesson) => setLessonDialog({ open: true, lesson })}
        onMoveLesson={(lesson, direction) =>
          toast(`Move ${lesson.title} ${direction}`)
        }
        onDeleteLesson={(lesson) => toast(`Delete ${lesson.title}`)}
      />
      <ModuleFormDialog
        {...moduleDialog}
        onOpenChange={(open) =>
          setModuleDialog((current) => ({ ...current, open }))
        }
        onSubmit={async (values) => toast(JSON.stringify(values))}
      />
      <LessonFormDialog
        {...lessonDialog}
        onOpenChange={(open) =>
          setLessonDialog((current) => ({ ...current, open }))
        }
        onSubmit={async (values) => toast(JSON.stringify(values))}
      />
    </>
  );
}

function StudentPreview() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState([]);
  const lesson = lessons[lessonIndex];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <CourseCard course={course} action={<Button>View course</Button>} />
        <CourseCard
          course={course}
          progress={45}
          action={<Button className="w-full">Continue</Button>}
        />
        <CheckoutSummary course={course} onPay={() => toast("Pay clicked")} />
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[20rem_1fr]">
        <CourseOutline
          modules={modules}
          currentLessonId={lesson._id}
          completedLessonIds={completedIds}
          onSelectLesson={(selected) =>
            setLessonIndex(lessons.findIndex(({ _id }) => _id === selected._id))
          }
        />
        <LessonViewer
          lesson={lesson}
          isCompleted={completedIds.includes(lesson._id)}
          onComplete={() => setCompletedIds((ids) => [...ids, lesson._id])}
          onPrevious={
            lessonIndex > 0 ? () => setLessonIndex(lessonIndex - 1) : undefined
          }
          onNext={
            lessonIndex < lessons.length - 1
              ? () => setLessonIndex(lessonIndex + 1)
              : undefined
          }
        />
      </div>
    </>
  );
}

function QuizPreview() {
  return (
    <>
      <QuizForm
        onSubmit={async (values) => toast(JSON.stringify(values))}
        onCancel={() => toast("Cancel clicked")}
      />
      <QuizPlayer
        quiz={quiz}
        onSubmit={(answers) => toast(JSON.stringify(answers))}
      />
      <QuizResult score={2} total={2} passed />
      <QuizResult
        score={1}
        total={2}
        passed={false}
        onRetry={() => toast("Retry clicked")}
      />
    </>
  );
}

function TablesPreview() {
  const [users, setUsers] = useState(initialUsers);

  return (
    <>
      <EnrollmentTable enrollments={enrollments} />
      <OrderTable orders={orders} />
      <UserTable
        users={users}
        currentUserId="u2"
        onToggleActive={(user, isActive) =>
          setUsers((current) =>
            current.map((item) =>
              item._id === user._id ? { ...item, isActive } : item,
            ),
          )
        }
      />
    </>
  );
}

const previews = [
  { value: "common", label: "Common", Component: CommonPreview },
  { value: "curriculum", label: "Curriculum", Component: CurriculumPreview },
  { value: "student", label: "Student", Component: StudentPreview },
  { value: "quiz", label: "Quiz", Component: QuizPreview },
  { value: "tables", label: "Tables", Component: TablesPreview },
];

function ComponentPreviewPage() {
  return (
    <main className="min-h-svh bg-muted/40">
      <div className="mx-auto max-w-6xl p-4 md:p-8">
        <PageHeader
          title="Component preview"
          description="Sample data only. This page exists only in development."
        />
        <Tabs defaultValue="common">
          <TabsList className="max-w-full justify-start overflow-x-auto">
            {previews.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {previews.map(({ value, Component }) => (
            <TabsContent key={value} value={value} className="space-y-6 pt-4">
              <Component />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </main>
  );
}

export default ComponentPreviewPage;
