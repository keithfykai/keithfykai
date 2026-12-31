import { useEffect, useRef, useState } from 'react';

function TimelineItem({ place, period, role, points = [], details = [] }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    // Slide in the first time the entry scrolls into view.
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <li
            ref={ref}
            className={`glass-card p-6 transition-all duration-700 sm:p-8 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="title-card">{place}</h3>
                <span className="glass-pill text-subtle">{period}</span>
            </div>
            <p className="mt-2 font-semibold text-accent">{role}</p>
            {points.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
                    {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
            )}
            {details.map(([label, value]) => (
                <p key={label} className="mt-3 text-sm text-subtle">
                    <span className="font-semibold text-foreground">{label}:</span> {value}
                </p>
            ))}
        </li>
    );
}

export function Timeline({ title, items }) {
    return (
        <section>
            <h2 className="title-section mb-6">{title}</h2>
            <ol className="space-y-4">
                {items.map((item) => <TimelineItem key={item.place + item.period} {...item} />)}
            </ol>
        </section>
    );
}
