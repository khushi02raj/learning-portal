import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS } from "@/constants/orders";

const variants = {
  [ORDER_STATUS.PENDING]: "secondary",
  [ORDER_STATUS.PAID]: "default",
  [ORDER_STATUS.FAILED]: "destructive",
  [ORDER_STATUS.REFUNDED]: "outline",
};

function OrderStatusBadge({ status }) {
  return (
    <Badge variant={variants[status]} className="capitalize">
      {status}
    </Badge>
  );
}

export default OrderStatusBadge;
