import React from 'react';
import { Box, Container, Card, CardContent, CardMedia, Typography, Button, Chip, Stack } from '@mui/material';
import { OpenInNew } from '@mui/icons-material';
import { motion } from 'motion/react';
import claudeCertification from '../../imports/claude.png';
import codexCertificate from '../../imports/codexudemy.jpg';
import copilotLockup from '../../imports/Copilot_Lockup_White.png';

const certificationSkills = [
  { label: 'Agent development', href: 'https://www.credly.com/skills/agent-development.b3367776' },
  { label: 'Application Security', href: 'https://www.credly.com/skills/application-security' },
  { label: 'Claude API integration', href: 'https://www.credly.com/skills/claude-api-integration' },
  { label: 'Context engineering', href: 'https://www.credly.com/skills/context-engineering' },
  { label: 'Eval & debugging', href: 'https://www.credly.com/skills/eval-debugging' },
  { label: 'MCP Server Development', href: 'https://www.credly.com/skills/mcp-server-development' },
  { label: 'Model Optimization', href: 'https://www.credly.com/skills/model-optimization' },
  { label: 'Prompt Engineering', href: 'https://www.credly.com/skills/prompt-engineering' },
];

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

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 360px)', lg: 'repeat(3, 360px)' }, gap: 4, justifyContent: 'start' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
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
                  sx={{ width: 260, height: 260, objectFit: 'contain', borderRadius: '50%' }}
                />
              </Box>

              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                <Typography variant="h5" component="h3" gutterBottom fontWeight={700}>
                  Certified Claude Developer
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                  Verified credential demonstrating practical knowledge and skills in Claude development.
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
                  {certificationSkills.map((skill) => (
                    <Chip
                      key={skill.label}
                      label={skill.label}
                      size="small"
                      component="a"
                      href={skill.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      clickable
                      variant="outlined"
                      sx={{ borderColor: 'rgba(255,255,255,0.2)', '&:hover': { borderColor: 'primary.main' } }}
                    />
                  ))}
                </Stack>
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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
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
              <Box sx={{ height: 300, overflow: 'hidden', bgcolor: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <CardMedia
                  component="img"
                  image={codexCertificate}
                  alt="Codex - The Practical Guide Udemy certificate"
                  sx={{ width: '100%', height: 300, objectFit: 'contain' }}
                />
              </Box>

              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                <Typography variant="h5" component="h3" gutterBottom fontWeight={700}>
                  Codex — The Practical Guide
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1, lineHeight: 1.6 }}>
                  Udemy certificate of completion covering practical Codex workflows and development techniques.
                </Typography>
                <Box>
                  <Button
                    size="small"
                    startIcon={<OpenInNew />}
                    href="https://www.udemy.com/certificate/UC-dfd762a1-5fd4-4e2c-a3d0-782cdc57b824/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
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
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 2,
                  bgcolor: 'linear-gradient(145deg, rgba(99,102,241,0.14), rgba(255,255,255,0.03))',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <CardMedia
                  component="img"
                  image={copilotLockup}
                  alt="GitHub Copilot credential"
                  sx={{ maxWidth: 240, height: 'auto', objectFit: 'contain' }}
                />
                <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.5 }}>
                  Microsoft Learn
                </Typography>
              </Box>

              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                <Typography variant="h5" component="h3" gutterBottom fontWeight={700}>
                  GitHub Copilot
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, flexGrow: 1, lineHeight: 1.6 }}>
                  Microsoft Learn credential covering GitHub Copilot and AI-assisted software development workflows.
                </Typography>
                <Box>
                  <Button
                    size="small"
                    startIcon={<OpenInNew />}
                    href="https://learn.microsoft.com/en-us/users/valentinerutto-1948/transcript/vmp4qtmkk8ropwz?source=docs&tab=credentials-tab"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Credentials
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
