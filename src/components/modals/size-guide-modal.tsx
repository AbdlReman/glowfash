"use client";

import { getSizeGuide } from "@/data/shop";
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
} from "@/components/ui/modal";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  category: string;
}

export default function SizeGuideModal({
  open,
  onClose,
  category,
}: SizeGuideModalProps) {
  const guide = getSizeGuide(category);

  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent maxWidthClassName="max-w-[640px]">
        <ModalCloseButton onClose={onClose} />
        <ModalBody>
          <h2 className="font-serif text-2xl font-semibold text-darker pr-8">
            {guide.title}
          </h2>
          <p className="text-sm text-body leading-relaxed">{guide.hint}</p>
          <div className="overflow-x-auto border border-lighter">
            <table className="w-full text-sm text-start">
              <thead className="bg-[#FCF8F2]">
                <tr>
                  {guide.columns.map((column) => (
                    <th key={column} className="px-4 py-3 font-semibold text-darker">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.rows.map((row) => (
                  <tr key={row.join("-")} className="border-t border-lighter">
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-3 text-body">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
