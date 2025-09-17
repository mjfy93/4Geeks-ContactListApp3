import { Form, redirect } from "react-router";

const user = "mjfy93"

export async function action({ request }) {
    const formData = await request.formData()

    const response = await fetch(`https://playground.4geeks.com/contact/agendas/${user}/contacts`, {
        method: 'POST',
        headers: {'content-type': 'application/json', accept: 'application/json'},
        body: JSON.stringify({
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: '',
            address: '',
        })
    })

    if (response.ok) {
        return redirect('/')
    }
}

export default function AddContact() {
    return (
        <Form method="post" className="d-grid m-1 p-1">
            <label>Full Name</label>
            <input type="text" name="name"  />
            <label >Phone</label>
            <input type="tel" name="phone" />
            <label>Email</label>
            <input type="email" name="email" />
            <label>Address</label>
            <input type="text" name="address" />
            <button type="submit" className="btn btn-info">Add</button>
            <a href="/">or go back to the contact list</a>

        </Form>
    )
}