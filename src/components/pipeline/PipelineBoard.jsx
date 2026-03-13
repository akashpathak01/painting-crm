import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { MoreHorizontal, Calendar, MapPin, DollarSign, Plus, Phone, MessageSquare, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/utils";

const initialStages = [
  { id: "new", name: "New Lead", color: "bg-blue-500" },
  { id: "contacted", name: "Contacted", color: "bg-indigo-500" },
  { id: "visit", name: "Site Visit", color: "bg-amber-500" },
  { id: "estimate", name: "Estimate Sent", color: "bg-emerald-500" },
  { id: "negotiation", name: "Negotiation", color: "bg-rose-500" },
  { id: "won", name: "Won Job", color: "bg-slate-900" },
];

const initialData = {
  new: [
    { id: "101", name: "Robert Fox", address: "123 Maple Ave", value: "$1,200", lastContact: "2h ago", priority: "Hot", tags: ["Interior"] },
    { id: "102", name: "Jane Cooper", address: "456 Oak Lane", value: "$3,500", lastContact: "5h ago", priority: "Warm", tags: ["Exterior"] },
  ],
  contacted: [
    { id: "103", name: "Cody Fisher", address: "789 Pine St", value: "$4,200", lastContact: "1d ago", priority: "Cold", tags: ["Commercial"] },
  ],
  visit: [
    { id: "104", name: "Esther Howard", address: "321 Cedar Rd", value: "$2,800", lastContact: "2d ago", priority: "Hot", tags: ["Residential"] },
  ],
  estimate: [
    { id: "105", name: "Jenny Wilson", address: "654 Birch Ct", value: "$8,500", lastContact: "3d ago", priority: "Warm", tags: ["Full Reno"] },
    { id: "106", name: "Guy Hawkins", address: "987 Elm Blvd", value: "$1,100", lastContact: "4d ago", priority: "Cold", tags: ["Kitchen"] },
  ],
  negotiation: [
    { id: "107", name: "Kristin Watson", address: "159 Willow Dr", value: "$5,600", lastContact: "1w ago", priority: "Hot", tags: ["Cabinet"] },
  ],
  won: [
    { id: "108", name: "Cam Williamson", address: "753 Spruce Ln", value: "$12,000", lastContact: "2w ago", priority: "Hot", tags: ["Exterior"] },
  ]
};

const PipelineBoard = () => {
  const [columns, setColumns] = useState(initialData);

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceCol = [...columns[source.droppableId]];
    const destCol = [...columns[destination.droppableId]];
    const [removed] = sourceCol.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceCol.splice(destination.index, 0, removed);
      setColumns({ ...columns, [source.droppableId]: sourceCol });
    } else {
      destCol.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: sourceCol,
        [destination.droppableId]: destCol,
      });
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-10 min-h-[calc(100vh-220px)] custom-scrollbar">
        {initialStages.map((stage) => (
          <div key={stage.id} className="flex-shrink-0 w-80 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full", stage.color)} />
                <h3 className="text-sm font-bold text-slate-800 tracking-tight">{stage.name}</h3>
                <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                  {columns[stage.id]?.length || 0}
                </span>
              </div>
              <div className="flex gap-1">
                 <button 
                   onClick={() => alert(`Adding new lead to ${stage.name}`)}
                   className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400"
                 >
                   <Plus size={16} />
                 </button>
                 <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400"><MoreHorizontal size={16} /></button>
              </div>
            </div>

            <Droppable droppableId={stage.id}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={cn(
                    "flex-1 space-y-4 rounded-2xl p-2 transition-colors duration-200",
                    snapshot.isDraggingOver ? "bg-blue-50/50 outline-2 outline-dashed outline-blue-200" : "bg-slate-100/50"
                  )}
                >
                  <AnimatePresence>
                    {columns[stage.id]?.map((card, index) => (
                      <Draggable key={card.id} draggableId={card.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{ ...provided.draggableProps.style }}
                            className={cn(
                              "bg-white p-4 rounded-xl shadow-sm border border-slate-200/60 select-none",
                              snapshot.isDragging ? "shadow-xl ring-2 ring-primary/20 rotate-2" : "hover:border-primary/30"
                            )}
                          >
                            <div className="flex justify-between items-start mb-2">
                               <Badge className={cn(
                                 "text-[8px] font-black tracking-widest uppercase px-1.5 py-0",
                                 card.priority === 'Hot' ? "bg-rose-100 text-rose-600" : card.priority === 'Warm' ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-500"
                               )}>
                                 {card.priority}
                               </Badge>
                               <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={14} /></button>
                            </div>

                            <h4 className="text-sm font-black text-slate-900 mb-1">{card.name}</h4>
                            <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1 mb-3">
                              <MapPin size={10} className="text-slate-300" />
                              {card.address}
                            </p>

                            <div className="flex flex-wrap gap-1 mb-4">
                               {card.tags.map(tag => (
                                 <span key={tag} className="text-[9px] font-bold bg-slate-50 text-slate-500 px-1.5 py-0.5 rounded">#{tag}</span>
                               ))}
                            </div>

                            <div className="flex justify-between items-center pt-3 border-t border-slate-50">
                               <div className="flex items-center gap-1 font-black text-slate-900 text-xs italic">
                                 <DollarSign size={12} className="text-emerald-500" />
                                 {card.value}
                               </div>
                               <div className="flex gap-2">
                                 <Phone size={12} className="text-slate-300 hover:text-primary cursor-pointer" />
                                 <MessageSquare size={12} className="text-slate-300 hover:text-primary cursor-pointer" />
                               </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  </AnimatePresence>
                  {provided.placeholder}
                  
                  <button 
                    onClick={() => alert(`Creating new card in ${stage.name} section...`)}
                    className="w-full py-2.5 bg-transparent hover:bg-white text-slate-400 hover:text-slate-600 border border-transparent hover:border-slate-200 rounded-xl transition-all flex items-center justify-center gap-2 text-[11px] font-bold"
                  >
                    <Plus size={14} />
                    Add Card
                  </button>
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
};

export default PipelineBoard;
