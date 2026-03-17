//FAQ Accordion
/*
<div class="faq-group">
    <div class="faq-group-header">
        <h4 class="text-md">How does the contact management feature help me keep track of clients and partners?</h4>
        <i class="fas fa-minus"></i>
    </div>
    <div class="faq-group-body open">
        Keep track of your contacts, gain valuable insights, analyse live data and performance metrics.
    </div>
</div>
*/
document.addEventListener('DOMContentLoaded', () => {
    const faqContainer=document.querySelector('.faq-content');//queryselector() buscar un elemento dentro

    //se llama event delegation, es una tecnica para manejar eventos en elementos dinamicos, en vez de agregar un event listener a cada elemento, se agrega a un contenedor padre y se verifica el objetivo del evento
    
     
    //a) to change the icon when we press the header or icon
    faqContainer.addEventListener('click', (e)=>{//e es el elemeto donde hice click
        const groupHeader=e.target.closest('.faq-group-header');//buscar el ancestro más cercano, ya que puedo hacer click el header or el icon
        
        if(!groupHeader) return;

        //we get the elements
        const group=groupHeader.parentElement;//subir al elemento padre
        const groupBody=group.querySelector('.faq-group-body');
        const icon=groupHeader.querySelector('i');
        
        //1) we do something with it(action) toogle + to - and viceversa
        icon.classList.toggle('fa-plus');
        icon.classList.toggle('fa-minus');
        
        //2)(toggle) to open and close the body of the faq
        groupBody.classList.toggle('open');

        //3) to close the other faq when we open one
        const otherGroups=faqContainer.querySelectorAll('.faq-group');//seleccionar todos los grupos
        
        otherGroups.forEach(otherGroup=>{
            if(otherGroup!==group){//si el grupo es diferente al que se hizo click
                const otherGroupBody=otherGroup.querySelector('.faq-group-body');
                const otherIcon=otherGroup.querySelector('.faq-group-header i');
                
                //cerrar el otro grupo
                otherGroupBody.classList.remove('open');
                otherIcon.classList.remove('fa-minus');
                otherIcon.classList.add('fa-plus');
            }
        });


    })

    //FAQ MENU
    /*<ul class="faq-menu">
        <li class="active">All</li>
        <li>Getting Started</li>
        <li>Pricing</li>
    </ul>*/
    const faqMenu=document.querySelector('.faq-menu');//queryselector() buscar un elemento dentro

    faqMenu.addEventListener('click', (e)=>{//e es el elemeto donde hice click
        const menuItem=e.target.closest('.faq-menu li');//buscar el ancestro más cercano, ya que puedo hacer click el header or el icon
        
        if(!menuItem) return;
        menuItem.classList.toggle('active');

        //we get the elements
        const menuItems=faqMenu.querySelectorAll('.faq-menu li');
        
        menuItems.forEach(item=>{
            if(item!==menuItem){
                item.classList.remove('active');
            }
        });


    })



}); 

//mobile menu
document.addEventListener('DOMContentLoaded', () => {
    const menuButton=document.querySelector('.hamburger-button');
    const mobileMenu=document.querySelector('.mobile-menu');

    menuButton.addEventListener('click',()=>{
        mobileMenu.classList.toggle('active');
    });
});