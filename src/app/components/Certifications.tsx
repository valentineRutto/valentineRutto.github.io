import React, { useEffect } from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';
import { motion } from 'motion/react';

export function Certifications() {
  useEffect(() => {
    const scriptId = 'credly-badge-script';

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = '//cdn.credly.com/assets/utilities/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <Box id="certifications" component="section" sx={{ py: { xs: 10, md: 16 } }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <Box mb={{ xs: 6, md: 8 }} textAlign="center">
            <Typography variant="h2" sx={{ mb: 2 }}>
              Certifications
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 650, mx: 'auto' }}>
              Verified credentials that recognize my skills and continued growth in software development.
            </Typography>
          </Box>
        </motion.div>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <Paper
              elevation={0}
              sx={{
                width: { xs: '100%', sm: 220 },
                maxWidth: '100%',
                p: 3,
                textAlign: 'center',
                bgcolor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.05)',
                  borderColor: 'primary.main',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
                Certified Claude Developer
              </Typography>
              <Box
                component="div"
                data-iframe-width="150"
                data-iframe-height="270"
                data-share-badge-id="f832af2b-e576-4557-ba87-9d928c7530d3"
                data-share-badge-host="https://www.credly.com"
                sx={{ display: 'flex', justifyContent: 'center', minHeight: 270 }}
              />
            </Paper>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
