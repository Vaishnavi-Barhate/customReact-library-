function customRender(reactElement, container) {
    /*
        const domElement = document.createElement (reactElement.type)
        domElement.innerHTML = reactElement.children
        domElement.setAttribute('href', reactElement.props.href)
        domElement.setAttribute('target', reactElement.props.target)
        container.appendChild(domElement)
    */
   //The code which we written is not optimized for all the cases as we have to set attributes manually for each props so we will use for loop to iterate through all the props and set them dynamically and make code modular
    const domElement = document.createElement (reactElement.type)
    domElement.innerHTML = reactElement.children

    for (const prop in reactElement.props) {
        if (prop === 'children') continue;
        domElement.setAttribute(prop, reactElement.props[prop])
    }  
    container.appendChild(domElement)
}

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit google'
}

const mainContainer = document.querySelector('#root');

customRender(reactElement, mainContainer)