"use client";

import { usePathname, useRouter } from "next/navigation";

type CategoryOption = {
    label: string;
    value: string;
};

const categoryOptions: CategoryOption[] = [
    { label: "Films", value: "/films" },
    { label: "People", value: "/people" },
    { label: "Planets", value: "/planets" },
    { label: "Species", value: "/species" },
    { label: "Vehicles", value: "/vehicles" },
    { label: "Starships", value: "/starships" },
];

export default function CategoryDropdown({ className }: { className?: string }) {
    const pathname = usePathname();
    const router = useRouter();

    const selectedValue = categoryOptions.find((option) => pathname.startsWith(option.value))?.value || "";

    function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const selectedValue = event.target.value;

        if (!selectedValue) {
            return;
        }

        router.push(selectedValue);
    }

    return (
        <select aria-label="Select category" value={selectedValue} className={className} onChange={handleChange}>
            <option value="">-- Select category --</option>
            {categoryOptions.map((option) => (
                <option key={option.label} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}
