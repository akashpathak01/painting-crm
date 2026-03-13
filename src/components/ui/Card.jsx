import React from "react";
import { cn } from "../../utils/utils";
import { motion } from "framer-motion";

const Card = React.forwardRef(({ className, children, animate = true, ...props }, ref) => {
  const Component = animate ? motion.div : "div";
  
  return (
    <Component
      ref={ref}
      initial={animate ? { opacity: 0, y: 20 } : undefined}
      animate={animate ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "glass rounded-2xl overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

const CardHeader = ({ className, ...props }) => (
  <div className={cn("p-6 pb-3", className)} {...props} />
);

const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-bold text-slate-900 leading-tight", className)} {...props} />
);

const CardDescription = ({ className, ...props }) => (
  <p className={cn("text-sm text-slate-500 mt-1", className)} {...props} />
);

const CardContent = ({ className, ...props }) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);

const CardFooter = ({ className, ...props }) => (
  <div className={cn("p-6 pt-0 border-t border-slate-100/50 mt-4", className)} {...props} />
);

Card.displayName = "Card";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
