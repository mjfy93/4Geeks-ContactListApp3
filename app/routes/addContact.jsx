import { Form, redirect } from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';

const user = "mjfy93";

export async function action({ request }) {
    const formData = await request.formData()

    const response = await fetch(`https://playground.4geeks.com/contact/agendas/${user}/contacts`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address')
        })
    })

   

    if (response.ok) {
        return redirect('/')
    }
}

export default function AddContact() {

    return (
        <Form method="post" className="d-grid m-1 p-1">
            <div class="input-group d-grid m-2 p-1 bg-light border border-dark">
                <h1 className="text-info d-flex justify-content-center">Create Contact</h1>
                <label className="text-info"><strong>Full Name</strong></label>
                <input type="text" name="name" placeholder="Pretty Name" className="p-1 "/>
                <label className="text-info"><strong>Phone</strong></label>
                <input type="tel" name="phone" placeholder="+57 333 123 4567" className="p-1 " />
                <label className="text-info"><strong>E-mail</strong></label>
                <input type="email" name="email" placeholder="123@abc.com" className="p-1 " />
                <label className="text-info"><strong>Address</strong></label>
                <input type="text" name="address" placeholder="123 Road, CityName, Country" className="p-1 " />
                <button type="submit" className="btn btn-info my-1">Add</button>
                <a href="/">or go back to the contact list</a>
            </div>
        </Form>
    )
}