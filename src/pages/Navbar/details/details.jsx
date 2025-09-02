import React from 'react'
import './details.css'

const details = () => {
  return (
    <div className='details-card'>
        <div className='details'>
            <div>
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/58ba0e08b79f094a810ba8be738fe894f88476a2_dd2ycq.png" alt="" className='details-img' />
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/cec78d557ced4a60a13cf1970145ab31c50a91f5_aaj8pt.png" alt="" className='details-img' />
            </div>
            <div>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666555/89125da6a431c8638008df0699a0659969008765_om2v7b.jpg" alt="" className='img1'/>
            </div>
            <div >
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666556/fa92b02e035d7f44a3b6c424e8d30e41f82a30ce_s8z2i6.png" alt="" className='details-img' />
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666554/5083dbf10b1310f93fb627c024ace1751e4e1dff_uducaj.png" alt="" className='details-img' />
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666556/fe5dbfcfe027ae1e7e36e7d174edd37c3ca0b9d0_ychxji.png" alt="" className='details-img' />
            <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756666556/d625e2acb74e9990ead5626314b86c7ace643f33_oeqrfv.png" alt="" className='details-img' />
            </div>
        </div>



        <div className='size-card'>
            <div>
            <p>SIZE (SELECT ONE)</p>
            <p>Variant 125g | 4.4oz</p>
            </div>
            <div>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708387/8d93649b099c59282802fa91e97511eef4488f59_wxogqn.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708386/200507dc6ca527981f47be16abbf956084e04dbd_epgkr1.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708386/d07b7562a11ef9ede254e5ffddc9a19e57a99608_gawiwm.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708386/7de1f09601655c832d5893519fdcced0e555d0c4_lrpyxi.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708386/f429565081532e5175a5f130ddd6ae84d203fb8c_g2xu7b.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708386/58c66a54fbac705a9aec08ed66696b0281f25e4a_fyzc9a.png" alt="" className='size-img'/>
                <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756708387/9e1262aea547565b6267d2ade6938b34433af5bb_phjwcn.png" alt="" className='size-img'/>
            </div>



            <div className='payment-card' >
                <div><p>PAYMENT OPTION (SELECT ONE)</p></div>
                <div className='btn-card'>
                    <div className='btn1-card'>
                        <button className='btn1'>
                            <p>One-time Purchase</p>
                            <p>$ 55.88 USD</p>
                        </button>
                    </div>
                    <div className='btn1-card'>
                        <button className='btn1 btn2'>
                            <p>Subscribe & Save 20%</p>
                            <p> $44.70 USD</p>
                        </button>
                    </div>
                </div>


                <div className='add-card'>
                    <div>
                        <p>SELECT QUANTITY</p>
                    </div>
                    <div className='add-btn-card'>

                    <div className='quantity'>
                        <button className='quantity-btn'>
                            +  1 -  
                        </button>
                    </div>
                    <div className='add-btn'>
                        <button className='Add'>Add To Cart</button>
                    </div>
                    </div>
                </div>
            </div>



            <div className='cart-card1'>
                <div className='bundle'>
                    <h2>Beauty Bundle</h2>
                </div>
                <div className='cart-card'>
                    <div className='cart-item'>
                        <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756726979/066620652678ace2a8b18d99958799a6750696c0_fgzmo6.png" alt=""  className='cart-img'/>
                        <h3>UMF 20+</h3>
                        <button className='cart-btn'> 250 ▿</button>
                    </div>
                    <div className='cart-item'>
                        <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756726980/327394c3fd8ec3ec3d902b06fa874c76353a27e5_myoipw.png" alt=""  className='cart-img'/>
                        <h3>UMF 24+</h3>
                        <button className='cart-btn'> 250 ▿</button>
                    </div>
                    <div className='cart-item'>
                        <img src="https://res.cloudinary.com/dn0v6bhw1/image/upload/v1756726979/999979079a923079d63d37a1077ca3eeb88fd930_nocsvt.png" alt=""  className='cart-img'/>
                        <h3>Wooden Spoon</h3>
                        
                    </div>
                    <div>
                        <h3><span className='rate'>$478.75 USD</span>430.88 USD <span className='save'>Save 10%</span></h3>
                        <button className='Add'>
                            Add Bundle To Cart
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default details