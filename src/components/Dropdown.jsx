export default function Dropdown({items}) {    
    return (
        <ul className="absolute top-[2rem] left-0 bg-gray-400 text-black shadow-lg rounded w-40 p-2">
            {items.map((item) => {
                return (
                    <li key={item.id} className="px-3 py-2 hover:bg-gray-200">
                        <a href={item.path}>{item.label}</a>
                    </li>
                );
            })}
        </ul>
    );
}
