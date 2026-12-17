"use client"
import { useState } from "react"

export type FormData = {
    id: string,
    name: string,
    age: number,
    email: string,
    address: string,
    gender: string,
    isBangladeshi: boolean | null,
    password: string,
    role: string,


}

export type ErrorData =
    {
        id?: string,
        name?: string,
        age?: string,
        email?: string,
        address?: string,
        gender?: string,
        isBangladeshi?: string,
        password?: string,
        role?: string,

    }



export default function RegistrationPage() {

    let [formData, setFormData] = useState<FormData>({
        id: "",
        name: "",
        age: 0,
        email: "",
        address: "",
        gender: "",
        isBangladeshi: null,
        password: "",
        role: "",

    })

    let [errorData, setErrorData] = useState<ErrorData>({})

    const print = () => {

        console.log(formData)
    }

    const Validate = () => {

        const errorObj: ErrorData = {}

        if (formData.id.trim().length == 0) {
            errorObj.id = "id requires"

        }
        else if (formData.id.trim().length < 5) {
            errorObj.id = "id cannot less than 5 char"
        }

        if (formData.name.trim().length == 0) {
            errorObj.name = "name requires"

        }
        else if (formData.name.trim().length < 5) {
            errorObj.name = "name cannot less than 5 char"
        }

        if (formData.email.trim().length == 0) {
            errorObj.email = "email requires"

        }

        if ((formData.age < 18) || (formData.age > 90)) {
            errorObj.age = "Age should be in between 18 to 90"

        }

        if (formData.address.trim().length == 0) {
            errorObj.address = "address requires"

        }

        if (formData.gender.trim().length == 0) {
            errorObj.gender = "gender requires"

        }

        if (formData.isBangladeshi == null) {
            errorObj.isBangladeshi = "Is bangladeshi answer requires"

        }

        if (formData.role.trim().length == 0) {
            errorObj.role = "roles requires"

        }

        if (formData.password.trim().length == 0) {
            errorObj.password = "pass requires"

        }
        else if (formData.password.trim().length < 8) {
            errorObj.password = "password cannot less than 8 char"
        }
        else if (formData.password.trim().length > 20) {
            errorObj.password = "password cannot be greater than 20 char"
        }



        setErrorData(errorObj)

        return Object.keys(errorObj).length === 0;

    }





    return (
        <div >
            <h1>
                This is Registration Page
            </h1>

            <form onSubmit={(e) => {
                e.preventDefault()

                if (Validate()) {
                    print()
                }

            }}>

                <label>
                    User Id:
                </label>
                <input className="border-2" type="text" id="id" value={formData.id} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            id: e.target.value,
                        }
                    )
                }}></input>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.id) ? (<p> {errorData.id}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User Name:
                </label>
                <input className="border-2" type="text" id="name" value={formData.name} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            name: e.target.value
                        }
                    )
                }}></input>

                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.name) ? (<p> {errorData.name}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User email:
                </label>
                <input className="border-2 my-2" type="email" id="email" value={formData.email} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            email: e.target.value
                        }
                    )

                }}></input>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.email) ? (<p> {errorData.email}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User age:
                </label>
                <input className="border-2 my-2" type="number" id="age" value={formData.age} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            age: Number(e.target.value)
                        }
                    )
                }}></input>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.age) ? (<p> {errorData.age}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User address:
                </label>
                <input className="border-2 my-2" type="text" id="address" value={formData.address} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            address: e.target.value
                        }
                    )
                }}></input>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.address) ? (<p> {errorData.address}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    gender:
                </label>
                <label>
                    <input type="radio" name="gender" id="maleRB" value="male" checked={(formData.gender) === "male"} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                gender: e.target.value
                            }
                        )
                    }} /> male
                </label>

                <label className="my-2">
                    <input type="radio" name="gender" value="female" id="femaleRB" checked={(formData.gender) === "female"} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                gender: e.target.value
                            }
                        )
                    }} />female

                </label>

                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.gender) ? (<p> {errorData.gender}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    is Bangladeshi?:
                </label>
                <label>
                    <input type="radio" name="bangladeshi" id="yesRB" value="yes" checked={(formData.isBangladeshi == true) ? true : false} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                isBangladeshi: (e.target.value === "yes") ? true : false

                            }



                        )
                    }
                    } />yes
                </label>
                <label>
                    <input type="radio" name="bangladeshi" id="noRB" value="no" checked={(formData.isBangladeshi == false) ? true : false} onChange={
                        (e) => {

                            setFormData(
                                {
                                    ...formData,
                                    isBangladeshi: (e.target.value === "no") ? false : true

                                }
                            )

                        }
                    } />no
                </label>


                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.isBangladeshi) ? (<p> {errorData.isBangladeshi}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User Role:
                </label>
                <select className="border-2 my-2" id="role" onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            role: e.target.value
                        }
                    )
                }
                } >
                    <option id="opt1" value=""> select an option</option>
                    <option id="opt2" value="faculty"> Faculty</option>
                    <option id="opt3" value="admin"> Admin</option>
                    <option id="opt4" value="student"> Student</option>
                </select>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.role) ? (<p> {errorData.role}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <label className="my-2">
                    User Password:
                </label>
                <input className="border-2 my-2" id="password" type="password" value={formData.password} onChange={(e) => {
                    setFormData(
                        {
                            ...formData,
                            password: e.target.value
                        }
                    )
                }}></input>
                <br></br>
                <span className="text-red-500">
                    {
                        (errorData.password) ? (<p> {errorData.password}</p>) : (<p></p>)
                    }

                </span>
                <br></br>

                <input className="px-4 py-2 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors" type="submit"></input>
                <input className="px-4 py-2 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors" type="reset" onClick={() => {
                    setFormData(
                        {
                            id: "",
                            name: "",
                            age: 0,
                            email: "",
                            address: "",
                            gender: "",
                            isBangladeshi: null,
                            password: "",
                            role: "",
                        }
                    )

                    setErrorData({})
                }
                }></input>



            </form>
        </div>
    )


}