import React, { useState } from 'react'

const Usestatetask = () => {
    const [togol,setTogol]=useState(false)
    const openbox=()=>{
        setTogol(!togol)
    }
    // const closebox=()=>{
    //     setTogol(false)
    // }
  return (
    <div className='main'>
        <button onClick={openbox}>{!togol?"open":"close"}</button>
        {/* <button onClick={closebox}>close</button> */}
        {
            togol?<div className='box'>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam aliquid officiis repellendus dicta possimus laboriosam, ipsa odit qui ducimus quo voluptatem  Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque pariatur cupiditate modi sapiente molestiae consectetur itaque suscipit illum odio, veritatis eligendi voluptatem earum! Repellendus libero adipisci consequuntur tenetur dolor quos ab reiciendis, voluptas nulla ex nisi necessitatibus laudantium, a rem, assumenda quisquam fugit beatae minus optio! Quo sed dolorum cumque exercitationem sunt ab, porro in ut et voluptas natus quasi aperiam quidem amet quae consectetur saepe temporibus delectus, esse veritatis possimus ullam cum nemo debitis! Veritatis molestiae, cum magnam hic facere nulla vero natus facilis officiis vitae laboriosam et libero, nobis accusamus aperiam labore dicta consequuntur adipisci quas rem doloribus distinctio eum! A harum cupiditate dolore tempore cumque voluptatum pariatur illum, doloremque aut fuga quasi rerum repudiandae ex, cum, obcaecati eius quibusdam! Odit accusantium ad incidunt sed culpa inventore sunt odio illo in mollitia nihil repellat nam, modi cumque maiores? Eaque perspiciatis maiores voluptatum obcaecati necessitatibus deserunt cumque facilis, quibusdam repudiandae ipsum unde qui fugit illum asperiores repellat odio. Illo, laudantium incidunt odio quia accusamus sapiente, hic iusto delectus assumenda quod atque sequi. Cupiditate dolore tempore voluptatum quidem nostrum animi eius provident quam non cumque iusto porro deserunt veritatis quod optio nam corrupti fuga dicta blanditiis, minima doloribus. Quasi, atque.
        </div>:""
        }
    </div>
  )
}

export default Usestatetask