import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Chip,
  Rating,
  Divider,
  Tab,
  Tabs,
  Paper,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Breadcrumbs,
  Link,
  LinearProgress,
} from '@mui/material';
import {
  Star,
  Verified,
  Schedule,
  AttachMoney,
  Message,
  CheckCircle,
  Cancel,
  MoreVert,
  Visibility,
  ThumbUp,
  ThumbDown,
  NavigateNext,
  AccessTime,
  Assignment,
  Person,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ViewProposalsPage = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState(''); // 'accept' or 'decline'
  const [anchorEl, setAnchorEl] = useState(null);

  // Mock data for proposals received
  const proposalsByProject = {
    "Custom Dining Table for Family Home": [
      {
        id: 'prop-001',
        artisan: {
          name: 'Robert Martinez',
          avatar: 'https://i.pravatar.cc/60?img=1',
          rating: 4.9,
          reviews: 127,
          level: 'Master Craftsman',
          isVerified: true,
          responseTime: '2 hours',
          location: 'Portland, OR',
          completedProjects: 89,
          memberSince: '2021'
        },
        proposal: {
          title: 'Custom Farmhouse Dining Table',
          description: 'I would love to create your custom dining table using reclaimed oak with traditional mortise and tenon joinery. The piece will be finished with a durable, food-safe finish perfect for family gatherings.',
          price: 3200,
          timeline: '5 weeks',
          materials: 'Reclaimed Oak, Natural Finish',
          experience: '15+ years in custom furniture making',
          portfolio: ['table1.jpg', 'table2.jpg', 'table3.jpg'],
          additionalServices: [
            'Free design consultation',
            'Progress photos during creation',
            'Delivery and setup included',
            '2-year craftsmanship warranty'
          ]
        },
        submittedAt: '2024-01-16T10:30:00Z',
        status: 'pending' // pending, accepted, declined
      },
      {
        id: 'prop-002',
        artisan: {
          name: 'Michael Thompson',
          avatar: 'https://i.pravatar.cc/60?img=2',
          rating: 4.7,
          reviews: 85,
          level: 'Expert Craftsman',
          isVerified: true,
          responseTime: '4 hours',
          location: 'Seattle, WA',
          completedProjects: 56,
          memberSince: '2022'
        },
        proposal: {
          title: 'Handcrafted Solid Wood Dining Table',
          description: 'I specialize in creating heirloom-quality furniture using sustainable hardwoods. For your project, I would use locally-sourced maple with a beautiful natural grain pattern.',
          price: 2800,
          timeline: '6 weeks',
          materials: 'Local Maple, Eco-friendly Finish',
          experience: '12+ years in sustainable woodworking',
          portfolio: ['maple1.jpg', 'maple2.jpg'],
          additionalServices: [
            'Sustainable materials guarantee',
            'Custom wood selection',
            'Professional delivery',
            '1-year warranty'
          ]
        },
        submittedAt: '2024-01-16T14:15:00Z',
        status: 'pending'
      },
      {
        id: 'prop-003',
        artisan: {
          name: 'Sarah Davis',
          avatar: 'https://i.pravatar.cc/60?img=3',
          rating: 4.8,
          reviews: 112,
          level: 'Master Craftsman',
          isVerified: true,
          responseTime: '1 hour',
          location: 'Austin, TX',
          completedProjects: 78,
          memberSince: '2020'
        },
        proposal: {
          title: 'Rustic Farmhouse Table with Benches',
          description: 'I would create a beautiful farmhouse-style dining set including the table and matching benches. Using reclaimed barn wood with traditional hand-forged hardware for an authentic look.',
          price: 3500,
          timeline: '4 weeks',
          materials: 'Reclaimed Barn Wood, Hand-forged Hardware',
          experience: '18+ years in rustic furniture',
          portfolio: ['rustic1.jpg', 'rustic2.jpg', 'rustic3.jpg'],
          additionalServices: [
            'Matching bench seating included',
            'Hand-forged metal accents',
            'Antique-style finish',
            'Full set coordination'
          ]
        },
        submittedAt: '2024-01-15T16:45:00Z',
        status: 'pending'
      }
    ]
  };

  const allProposals = Object.values(proposalsByProject).flat();
  const pendingProposals = allProposals.filter(p => p.status === 'pending');
  const acceptedProposals = allProposals.filter(p => p.status === 'accepted');
  const declinedProposals = allProposals.filter(p => p.status === 'declined');

  const handleAcceptProposal = (proposal) => {
    setSelectedProposal(proposal);
    setActionType('accept');
    setActionDialogOpen(true);
  };

  const handleDeclineProposal = (proposal) => {
    setSelectedProposal(proposal);
    setActionType('decline');
    setActionDialogOpen(true);
  };

  const handleContactArtisan = (artisan) => {
    navigate(`/contact/${artisan.name.toLowerCase().replace(' ', '-')}`);
  };

  const confirmAction = () => {
    // In a real app, this would make an API call
    console.log(`${actionType} proposal:`, selectedProposal.id);
    setActionDialogOpen(false);
    setSelectedProposal(null);
  };

  const getProposalsToShow = () => {
    switch (tabValue) {
      case 0: return pendingProposals;
      case 1: return acceptedProposals;
      case 2: return declinedProposals;
      default: return allProposals;
    }
  };

  const ProposalCard = ({ proposal }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card sx={{ mb: 3, border: proposal.status === 'accepted' ? '2px solid #4caf50' : 'none' }}>
        <CardContent sx={{ p: 3 }}>
          {/* Artisan Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar src={proposal.artisan.avatar} sx={{ width: 56, height: 56 }} />
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {proposal.artisan.name}
                  </Typography>
                  {proposal.artisan.isVerified && (
                    <Verified sx={{ fontSize: 18, color: 'primary.main' }} />
                  )}
                  <Chip 
                    label={proposal.artisan.level} 
                    size="small" 
                    color="primary"
                    sx={{ ml: 1 }}
                  />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Rating value={proposal.artisan.rating} precision={0.1} size="small" readOnly />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {proposal.artisan.rating}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    ({proposal.artisan.reviews} reviews)
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {proposal.artisan.location} • {proposal.artisan.completedProjects} projects completed
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip 
                label={proposal.status.toUpperCase()} 
                color={proposal.status === 'accepted' ? 'success' : proposal.status === 'declined' ? 'error' : 'default'}
                size="small"
              />
              <IconButton size="small">
                <MoreVert />
              </IconButton>
            </Box>
          </Box>

          {/* Proposal Details */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              {proposal.proposal.title}
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.6, mb: 2 }}>
              {proposal.proposal.description}
            </Typography>
          </Box>

          {/* Key Details */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50', borderRadius: 2 }}>
                <AttachMoney sx={{ color: 'success.main', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'success.main' }}>
                  ${proposal.proposal.price.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Total Price
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'info.50', borderRadius: 2 }}>
                <Schedule sx={{ color: 'info.main', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'info.main' }}>
                  {proposal.proposal.timeline}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Timeline
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
                <Assignment sx={{ color: 'primary.main', mb: 1 }} />
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                  {proposal.proposal.materials}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Materials & Approach
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Additional Services */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              What's Included:
            </Typography>
            <Grid container spacing={1}>
              {proposal.proposal.additionalServices.map((service, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle sx={{ fontSize: 16, color: 'success.main' }} />
                    <Typography variant="body2">{service}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Action Buttons */}
          {proposal.status === 'pending' && (
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                color="success"
                startIcon={<ThumbUp />}
                onClick={() => handleAcceptProposal(proposal)}
                sx={{ px: 3 }}
              >
                Accept Proposal
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<ThumbDown />}
                onClick={() => handleDeclineProposal(proposal)}
              >
                Decline
              </Button>
              <Button
                variant="outlined"
                startIcon={<Message />}
                onClick={() => handleContactArtisan(proposal.artisan)}
              >
                Message Artisan
              </Button>
              <Button
                variant="outlined"
                startIcon={<Visibility />}
                onClick={() => navigate(`/profile/${proposal.artisan.name.toLowerCase().replace(' ', '-')}`)}
              >
                View Profile
              </Button>
            </Box>
          )}

          {proposal.status === 'accepted' && (
            <Alert severity="success" sx={{ mt: 2 }}>
              ✅ Proposal accepted! The artisan will contact you soon to begin the project.
            </Alert>
          )}

          {proposal.status === 'declined' && (
            <Alert severity="info" sx={{ mt: 2 }}>
              This proposal was declined.
            </Alert>
          )}

          {/* Submission Time */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Submitted {new Date(proposal.submittedAt).toLocaleDateString()} at {new Date(proposal.submittedAt).toLocaleTimeString()}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/" sx={{ textDecoration: 'none' }}>
          Home
        </Link>
        <Link color="inherit" href="/client/dashboard" sx={{ textDecoration: 'none' }}>
          Dashboard
        </Link>
        <Typography color="text.primary">Proposals</Typography>
      </Breadcrumbs>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #6139AD 0%, #8B5FD6 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Artisan Proposals
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Review and manage proposals from talented artisans
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {allProposals.length} total proposals • {pendingProposals.length} awaiting your review
          </Typography>
        </Box>
      </motion.div>

      {/* Tabs */}
      <Paper sx={{ mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ px: 2 }}
        >
          <Tab 
            label={`Pending (${pendingProposals.length})`} 
            icon={<AccessTime />} 
            iconPosition="start"
          />
          <Tab 
            label={`Accepted (${acceptedProposals.length})`} 
            icon={<CheckCircle />} 
            iconPosition="start"
          />
          <Tab 
            label={`Declined (${declinedProposals.length})`} 
            icon={<Cancel />} 
            iconPosition="start"
          />
        </Tabs>
      </Paper>

      {/* Proposals List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {getProposalsToShow().length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center' }}>
            <Assignment sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No {tabValue === 0 ? 'pending' : tabValue === 1 ? 'accepted' : 'declined'} proposals
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {tabValue === 0 
                ? 'New proposals will appear here when artisans submit them.'
                : tabValue === 1 
                ? 'Accepted proposals will be shown here.'
                : 'Declined proposals will be listed here.'
              }
            </Typography>
          </Paper>
        ) : (
          getProposalsToShow().map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} />
          ))
        )}
      </motion.div>

      {/* Action Confirmation Dialog */}
      <Dialog
        open={actionDialogOpen}
        onClose={() => setActionDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {actionType === 'accept' ? 'Accept Proposal' : 'Decline Proposal'}
        </DialogTitle>
        <DialogContent>
          {actionType === 'accept' ? (
            <Alert severity="success" sx={{ mb: 2 }}>
              You're about to accept this proposal from {selectedProposal?.artisan.name} for ${selectedProposal?.proposal.price.toLocaleString()}.
            </Alert>
          ) : (
            <Alert severity="warning" sx={{ mb: 2 }}>
              Are you sure you want to decline this proposal from {selectedProposal?.artisan.name}?
            </Alert>
          )}
          
          <TextField
            fullWidth
            label={actionType === 'accept' ? 'Message to Artisan (Optional)' : 'Reason for Declining (Optional)'}
            multiline
            rows={3}
            placeholder={
              actionType === 'accept' 
                ? 'Let the artisan know you\'re excited to work with them...'
                : 'Provide feedback to help the artisan improve...'
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActionDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color={actionType === 'accept' ? 'success' : 'error'}
            onClick={confirmAction}
          >
            {actionType === 'accept' ? 'Accept Proposal' : 'Decline Proposal'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ViewProposalsPage;
