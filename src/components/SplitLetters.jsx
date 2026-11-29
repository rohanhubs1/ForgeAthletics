import { motion } from 'framer-motion';

export function SplitLetters({ text, className = '', delay = 0.12 }) {
  const words = text.split(' ');

  return (
    <span className={className} style={{ perspective: '800px' }} aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            marginRight: wIdx < words.length - 1 ? '0.32em' : '0',
          }}
          aria-hidden="true"
        >
          {word.split('').map((char, cIdx) => (
            <span
              className="char-mask"
              key={`${char}-${cIdx}`}
              style={{ paddingInline: '0.04em', marginInline: '-0.04em' }}
            >
              <motion.span
                className="char-inner"
                initial={{
                  y: '118%',
                  opacity: 0,
                  rotateX: 72,
                  scale: 0.88,
                  filter: 'blur(6px)',
                }}
                animate={{
                  y: '0%',
                  opacity: 1,
                  rotateX: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                }}
                transition={{
                  duration: 0.72,
                  delay: delay + (wIdx * 5 + cIdx) * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
