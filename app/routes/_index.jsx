import { useLoaderData, Form, Link } from "react-router"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faPhone, faEnvelope, faLocationPin, faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';
import Navbar from "../components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';




const user = "mjfy93";

export async function loader() {
  const resp = await fetch(`https://playground.4geeks.com/contact/agendas/${user}`,)
  if (!resp.ok) {
    await fetch(`https://playground.4geeks.com/contact/agendas/${user}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
  }
  else {
    const data = await resp.json();

    return data;
  }
}
export async function action({ request }) {
  const formData = await request.formData();
  
  

  const idNum = formData.get('idNum')
  await fetch(`https://playground.4geeks.com/contact/agendas/mjfy93/contacts/${idNum}`, {
    method: 'DELETE'
  });
  return null;

}





export default function Home() {
  const data = useLoaderData();
  



  return (
    <>
    <Navbar/>
      <h1 className="d-flex justify-content-center text-info"><u>Contact List</u></h1>
      {data.contacts && data.contacts.map((e, i) => (
        <div className="container-fluid border border-info m-2 p-2" key={i}>
          <div className="d-grid gap-2 d-flex justify-content-end">
            <Form method="delete">
              <input type="hidden" name="idNum" value={e.id} />
              <button type="submit" className="btn btn-info" ><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon> </button>
            </Form>
            <button type="submit" className="btn btn-info " >
              <Link to='/editContact' state={{id: e.id, contact: e}}><FontAwesomeIcon icon={faPencil} className="link-dark"/></Link>
            </button>
          </div>
          <div className="row " >
            <div className="col-4 d-grid p-2 justify-content-center align-items-center" id="imgContainer">
              <img className="img-fluid rounded-circle border border-0 " src="https://placehold.co/100" />
            </div>
            <div className="col-8 p-1 d-grid">
              <span className=" m-1">
                <FontAwesomeIcon icon={faUser} />
                {e.name}
              </span>
              <span className=" m-1">
                <FontAwesomeIcon icon={faPhone} />
                {e.phone}
              </span>
              <span className=" m-1">
                <FontAwesomeIcon icon={faEnvelope} />
                {e.email}
              </span>
              <span className=" m-1">
                <FontAwesomeIcon icon={faLocationPin} />
                {e.address}
              </span>
            </div>
          </div>
        </div>
      ))
      }
    </>
  )
}