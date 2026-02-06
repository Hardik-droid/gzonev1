import { useState, useEffect } from "react";
import AdminCard from "./AdminCard";

const AdminDynamicList = ({ title, label, values = [], onChange }) => {
    const [items, setItems] = useState(values.length ? values : [""]);

    useEffect(() => {
        if (values && values.length !== items.length) {
             setItems(values.length ? values : [""]);
        } else if (values && JSON.stringify(values) !== JSON.stringify(items)) {
             setItems(values);
        }
    }, [values]);

    const handleChange = (newItems) => {
        setItems(newItems);
        onChange(newItems);
    };

    return (
        <AdminCard
            title={title}
            actions={
                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => handleChange([...items, ""])}
                        className="admin-btn-pill"
                    >
                        ADD
                    </button>
                    <button
                        type="button"
                        onClick={() => items.length > 1 && handleChange(items.slice(0, -1))}
                        className="admin-btn-outline"
                    >
                        REMOVE
                    </button>
                </div>
            }
        >
            <label className="block text-sm mb-2 font-semibold">{label}</label>

            <div className="space-y-4">
                {items.map((v, i) => (
                    <input
                        key={i}
                        value={v}
                        onChange={e => {
                            const copy = [...items];
                            copy[i] = e.target.value;
                            handleChange(copy);
                        }}
                        className="w-full h-10 rounded-lg border border-admin-border px-4 focus:outline-none focus:border-admin-primary transition-colors"
                    />
                ))}
            </div>
        </AdminCard>
    );
};

export default AdminDynamicList;
