export default function CardFasillities({ title, description }) {
    return (
        <div className="mt-5 p-5 bg-white rounded-xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-lg text-stone-800">{title}</h3>
            <p className="text-sm text-stone-600 mt-1">{description}</p>
        </div>
    );
}