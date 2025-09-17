import { useLoaderData } from "react-router"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faPhone, faEnvelope, faLocationPin } from '@fortawesome/free-solid-svg-icons';


const user = "mjfy93"

export async function loader() {
  const resp = await fetch(`https://playground.4geeks.com/contact/agendas/${user}`)
  const data = await resp.json()
  return data
}

export default function Home() {
  const data = useLoaderData()
  console.log(data);

  return (
    <>
      <h1 className="d-flex justify-content-center text-info"><u>Contact List</u></h1>
      {data.contacts && data.contacts.map((e, i) => (
        <div className="container-fluid border border-info m-2" >
          <div className="row " >
            <div className="col-2 p-1">
              <img src="https://placehold.co/70x70" />
            </div>
              <div className="col-10 p-1">
                <ul className="list-group">
                <li className="list-group-item">
                  <FontAwesomeIcon icon={faUser} />
                  Name: {e.name}
                </li>
                <li className="list-group-item">
                  <FontAwesomeIcon icon={faPhone} />
                  Phone: {e.phone}
                </li>
                <li className="list-group-item">
                  <FontAwesomeIcon icon={faEnvelope} />
                  E-mail: {e.email}
                </li>
                <li className="list-group-item">
                  <FontAwesomeIcon icon={faLocationPin} />
                  Address: {e.address}
                </li>
                </ul>              
            </div>
          </div>
        </div>
      ))
      }
    </>
  )
}