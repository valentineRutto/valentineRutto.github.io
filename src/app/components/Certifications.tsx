import React from 'react';
import { Box, Container, Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { OpenInNew } from '@mui/icons-material';
import { motion } from 'motion/react';
import claudeCertification from '../../imports/claude.png';

export function Certifications() {
  return (
    <Box id="certifications" component="section" sx={{ py: { xs: 10, md: 16 } }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <Box mb={8}>
            <Typography variant="h2" sx={{ mb: 2 }}>
              Certifications
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600 }}>
              Verified credentials that recognize my skills and continued growth in software development.
            </Typography>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          style={{ maxWidth: 360, marginLeft: 'auto', marginRight: 'auto' }}
        >
          <Card
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'rgba(255,255,255,0.02)',
              transition: 'transform 0.3s ease, border-color 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                borderColor: 'primary.main',
              },
            }}
          >
            <Box
              sx={{
                height: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                bgcolor: 'rgba(255,255,255,0.04)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <CardMedia
                component="img"
                image={claudeCertification}
                alt="Certified Claude Developer credential"
                sx={{
                  width: 260,
                  height: 260,
                  objectFit: 'contain',
                  borderRadius: '50%',
                }}
              />
            </Box>

            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
              <Typography variant="h5" component="h3" gutterBottom fontWeight={700}>
                Certified Claude Developer
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1, lineHeight: 1.6 }}>
                Verified credential demonstrating practical knowledge and skills in Claude development.
              </Typography>
              <Box>
                <Button
                  size="small"
                  startIcon={<OpenInNew />}
                  href="https://www.credly.com/badges/f832af2b-e576-4557-ba87-9d928c7530d3"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Credential
                </Button>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
}
