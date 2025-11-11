// BodCard.js
import React, { useState } from 'react';

const BodCard = ({ image, name, position, bio }) => {
   const [isHovered, setIsHovered] = useState(false);
 
   return (
     <div
       className="image-card-container"
       onMouseEnter={() => setIsHovered(true)}
       onMouseLeave={() => setIsHovered(false)}
       style={{
         width: '18rem',
         position: 'relative',
         borderRadius: '0.375rem',
         border: '1px solid grey',
         overflow: 'hidden',
         transition: 'all 0.3s ease',
         height: isHovered ? 'auto' : '300px', 
         boxShadow: isHovered ? '0 4px 12px rgba(0,0,0,0.2)' : 'none'
       }}
     >
       {/* Image OR Expanded Bio Area */}
       <div
         className="position-relative"
         style={{
           height: isHovered ? 'auto' : '200px', // Expand height when hovered
           minHeight: '200px',
           display: 'flex',
           alignItems: 'center',
           justifyContent: 'center',
           background: isHovered ? 'linear-gradient(45deg, #1a1a2e, #16213e)' : 'transparent',
           padding: isHovered ? '1.5rem' : '0',
           transition: 'height 0.3s ease, padding 0.3s ease'
         }}
       >
         {!isHovered ? (
           // Show Image
           <img
             src={image}
             alt={name}
             className="img-fluid w-100 h-100"
             style={{
               objectFit: 'cover',
               transition: 'transform 0.3s ease'
             }}
           />
         ) : (
           // Show Bio (replaces image, expands to fit)
           <div
             className="text-white text-center"
             style={{
               fontSize: '0.9rem',
               lineHeight: '1.5',
               maxWidth: '90%',
               wordWrap: 'break-word',
               textAlign: 'center'
             }}
           >
             <p className="mb-0">{bio}</p>
           </div>
         )}
       </div>
 
       {/* Always Visible: Name + Position */}
       <div
         className="card-body p-3 text-center"
         style={{
           background: 'white',
           borderTop: 'none',
           borderBottomLeftRadius: '0.375rem',
           borderBottomRightRadius: '0.375rem',
           transition: 'background 0.3s ease'
         }}
       >
         <h5 className="card-title mb-0">{name}</h5>
         <p className="card-text small text-muted mb-0">{position}</p>
       </div>
     </div>
   );
 };
 

export default BodCard;