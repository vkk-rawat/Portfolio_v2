import { redirect } from "next/navigation";

export const metadata = {
  title: "Résumé | Vivek Rawat",
  description:
    "Résumé of Vivek Rawat — Senior Full-Stack Engineer. View online or download the PDF.",
};

export default function ResumePage() {
  redirect(
    "https://drive.google.com/drive/folders/1zIc7gsmOOj29kMtHKbV-PfumCvcNa_2X?usp=drive_link",
  );
}
