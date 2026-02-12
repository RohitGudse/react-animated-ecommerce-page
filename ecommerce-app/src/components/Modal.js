export default function Modal({children,close}){
return (
<div className="overlay" onClick={close}>
<div className="modal" onClick={e=>e.stopPropagation()}>
{children}
</div>
</div>
);
}