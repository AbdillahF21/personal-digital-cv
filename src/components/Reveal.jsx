import {motion,useReducedMotion} from 'framer-motion';

export default function Reveal({children,className='',delay=0,direction='up'}){
 const reduce=useReducedMotion();
 const offset=direction==='left'?{x:-28,y:0}:direction==='right'?{x:28,y:0}:{x:0,y:28};
 return <motion.div
  className={className}
  initial={reduce?false:{opacity:0,filter:'blur(7px)',...offset}}
  whileInView={reduce?undefined:{opacity:1,filter:'blur(0px)',x:0,y:0}}
  viewport={{once:false,amount:.14,margin:'0px 0px -7% 0px'}}
  transition={{duration:.62,delay,ease:[.22,1,.36,1]}}
 >{children}</motion.div>;
}
