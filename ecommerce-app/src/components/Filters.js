export default function Filters({ setCategory }) {
    return (
        <select onChange={e => setCategory(e.target.value)}>
            <option value="">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Bags">Bags</option>
        </select>
    );
}