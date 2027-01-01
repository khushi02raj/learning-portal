import { Button } from "@/components/ui/button";
import SectionCard from "@/components/ui/SectionCard";
import { Separator } from "@/components/ui/separator";
import { formatPaise } from "@/utils/currency";

function CheckoutSummary({ course, isLoading, onPay }) {
  const price = formatPaise(course.pricing.amount);
  const isFree = course.pricing.amount === 0;

  return (
    <SectionCard title="Order summary">
      <div className="space-y-4">
        <div className="flex justify-between gap-4">
          <span>{course.title}</span>
          <span className="tabular-nums">{price}</span>
        </div>
        <Separator />
        <div className="flex justify-between gap-4 font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{price}</span>
        </div>
        <Button
          size="lg"
          className="w-full"
          disabled={isLoading}
          onClick={onPay}
        >
          {isLoading
            ? "Please wait..."
            : isFree
              ? "Enroll for free"
              : `Pay ${price}`}
        </Button>
      </div>
    </SectionCard>
  );
}

export default CheckoutSummary;
