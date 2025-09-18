import { Form, useLocation, redirect } from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';

export async function action({ request }) {
    const formData = await request.formData()
    const idNum = formData.get('idNum')
    const updateContact = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        address: formData.get("address")
    };

    const response = await fetch(`https://playground.4geeks.com/contact/agendas/mjfy93/contacts/${idNum}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(updateContact)
    })

    if (response.ok) {
        return redirect('/')
    }

}
export default function EditContact() {
    const location = useLocation()
    const contact = location.state?.contact
    const id = location.state?.id



    return (

        <Form method="put" className="d-grid ">

            {contact && <>
                <h1>Edit Contact</h1>
                <div class=" m-1 p-1 bg-light border border-dark">
                    <input type="hidden" name="idNum" defaultValue={id} />
                    <input className="form-control m-1" type="text" name="name" defaultValue={contact.name} />
                    <input className="form-control m-1" type="text" name="phone" defaultValue={contact.phone} />
                    <input className="form-control m-1" type="text" name="email" defaultValue={contact.email} />
                    <input className="form-control m-1" type="text" name="address" defaultValue={contact.address} />
                    <div className="d-grid">
                        <button type="submit" className="btn btn-info">Submit Changes</button>
                        <a href="/">or go back to the contact list</a>
                    </div>
                </div>
            </>
            }
        </Form>

    )
}