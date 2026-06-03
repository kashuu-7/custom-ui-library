import React from 'react'

const Accordian = () => {
  return (
    <div className="accordion col-md-6" id="accordionExample">
  <div className="accordion-item my-2 rounded">
    <h2 className="accordion-header">
      <button className="accordion-button rounded" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        <strong>What is a custom hook?</strong>
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        A custom hook is a JavaScript function that calls other hooks. It lets you extract and reuse stateful logic across components
      </div>
    </div>
  </div>
  <div className="accordion-item my-2 rounded">
    <h2 className="accordion-header">
      <button className="accordion-button rounded collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        <strong>When to use Context API?</strong>
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        Use Context API when data needs to be accessible by many components at different nesting levels, avoiding prop drilling.
      </div>
    </div>
  </div>
  <div className="accordion-item my-2 rounded">
    <h2 className="accordion-header">
      <button className="accordion-button rounded collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        <strong>What is a Portal?</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        Portals provide a first-class way to render children into a DOM node that exists outside the DOM hierarchy of the parent component.
      </div>
    </div>
  </div>
</div>
  )
}

export default Accordian
