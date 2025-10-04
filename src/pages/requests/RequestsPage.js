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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Paper,
  IconButton,
  Pagination,
  Divider,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  Breadcrumbs,
  Link,
  LinearProgress,
} from '@mui/material';
import {
  Search,
  FilterList,
  Star,
  Verified,
  Schedule,
  LocationOn,
  TrendingUp,
  AttachMoney,
  Assignment,
  Person,
  Visibility,
  GridView,
  ViewList,
  NavigateNext,
  AccessTime,
  Send,
  BookmarkBorder,
  Bookmark,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const RequestsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [budgetRange, setBudgetRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [savedRequests, setSavedRequests] = useState(new Set());
  const [viewMode, setViewMode] = useState('grid');

  // Mock data for artisan project requests
  const categories = [
    { name: 'All Categories', count: 89 },
    { name: 'Woodworking & Carpentry', count: 23 },
    { name: 'Pottery & Ceramics', count: 12 },
    { name: 'Jewelry Making', count: 18 },
    { name: 'Textile & Fiber Arts', count: 15 },
    { name: 'Metalworking & Blacksmithing', count: 11 },
    { name: 'Painting & Fine Arts', count: 8 },
    { name: 'Leatherworking', count: 9 },
    { name: 'Glassblowing & Glasswork', count: 7 }
  ];

  const jobRequests = [
    {
      id: 1,
      title: "Custom Dining Table for Family Home",
      description: "Looking for a skilled woodworker to create a custom dining table that seats 8 people comfortably. We prefer reclaimed wood with a modern farmhouse style that will complement our home's aesthetic. This is a special piece for our family home where we'll gather for years to come.",
      client: {
        name: "Jennifer Martinez",
        avatar: "https://i.pravatar.cc/50?img=20",
        rating: 4.8,
        reviews: 23,
        verified: true,
        memberSince: "2022",
        location: "Portland, OR"
      },
      category: "Woodworking & Carpentry",
      budget: {
        min: 2000,
        max: 4000,
        type: "fixed"
      },
      deadline: "6 weeks",
      skills: ["Custom Furniture", "Reclaimed Wood", "Farmhouse Style", "Joinery", "Wood Finishing"],
      postedTime: "2 hours ago",
      proposals: 12,
      urgency: "medium",
      requirements: [
        "5+ years furniture making experience",
        "Portfolio of custom dining tables",
        "Experience with reclaimed materials",
        "Traditional joinery techniques"
      ],
      featured: true
    },
    {
      id: 2,
      title: "Wedding Portrait Commission - Oil Painting",
      description: "Seeking a talented artist to create a custom oil painting portrait from our wedding photos. Looking for realistic style with romantic atmosphere. This will be a centerpiece in our home and a treasured family heirloom for generations.",
      client: {
        name: "Michael Chen",
        avatar: "https://i.pravatar.cc/50?img=21",
        rating: 4.9,
        reviews: 41,
        verified: true,
        memberSince: "2021",
        location: "Charleston, SC"
      },
      category: "Painting & Fine Arts",
      budget: {
        min: 800,
        max: 1500,
        type: "fixed"
      },
      deadline: "8 weeks",
      skills: ["Oil Painting", "Portrait Art", "Realistic Style", "Canvas Work", "Color Theory"],
      postedTime: "5 hours ago",
      proposals: 8,
      urgency: "high",
      requirements: [
        "3+ years portrait painting experience",
        "Portfolio of realistic oil paintings",
        "Experience with wedding/couple portraits",
        "Traditional painting techniques"
      ],
      featured: false
    },
    {
      id: 3,
      title: "Handmade Ceramic Dinnerware Set",
      description: "Looking for a potter to create a complete dinnerware set for 6 people. Prefer earthy, organic shapes with natural glazes that complement our rustic kitchen aesthetic. Each piece should be unique while maintaining visual harmony as a set.",
      client: {
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/50?img=22",
        rating: 4.7,
        reviews: 15,
        verified: false,
        memberSince: "2023",
        location: "Santa Fe, NM"
      },
      category: "Pottery & Ceramics",
      budget: {
        min: 800,
        max: 1200,
        type: "fixed"
      },
      deadline: "5 weeks",
      skills: ["Wheel Throwing", "Glazing", "Dinnerware", "Natural Glazes", "Functional Ceramics"],
      postedTime: "1 day ago",
      proposals: 15,
      urgency: "medium",
      requirements: [
        "Wheel throwing expertise",
        "Portfolio of dinnerware sets",
        "Natural glaze techniques",
        "Food-safe ceramic practices"
      ],
      featured: true
    },
    {
      id: 4,
      title: "Custom Engagement Ring Design",
      description: "Looking for a skilled jeweler to create a unique engagement ring. Seeking vintage-inspired design with ethically sourced diamonds. This is a once-in-a-lifetime piece that needs to be absolutely perfect and reflect our love story.",
      client: {
        name: "David Wilson",
        avatar: "https://i.pravatar.cc/50?img=23",
        rating: 4.6,
        reviews: 32,
        verified: true,
        memberSince: "2020",
        location: "Seattle, WA"
      },
      category: "Jewelry Making",
      budget: {
        min: 3000,
        max: 8000,
        type: "fixed"
      },
      deadline: "6 weeks",
      skills: ["Ring Design", "Metalsmithing", "Diamond Setting", "Vintage Style", "Ethical Sourcing"],
      postedTime: "3 hours ago",
      proposals: 9,
      urgency: "high",
      requirements: [
        "5+ years jewelry making experience",
        "Portfolio of engagement rings",
        "Metalsmithing and stone setting expertise",
        "Experience with ethical diamond sourcing"
      ],
      featured: false
    },
    {
      id: 5,
      title: "Custom Woven Wall Hanging",
      description: "Seeking a textile artist to create a large custom wall hanging for our living room. Interested in natural fibers with earthy tones that incorporate traditional weaving techniques. This piece will be the focal point of our space.",
      client: {
        name: "Dr. Emily Rodriguez",
        avatar: "https://i.pravatar.cc/50?img=24",
        rating: 4.9,
        reviews: 18,
        verified: true,
        memberSince: "2022",
        location: "Asheville, NC"
      },
      category: "Textile & Fiber Arts",
      budget: {
        min: 500,
        max: 1200,
        type: "fixed"
      },
      deadline: "4 weeks",
      skills: ["Hand Weaving", "Natural Fibers", "Wall Hangings", "Traditional Techniques", "Fiber Art"],
      postedTime: "6 hours ago",
      proposals: 6,
      urgency: "medium",
      requirements: [
        "Traditional weaving experience",
        "Portfolio of wall hangings",
        "Natural fiber expertise",
        "Color theory and design skills"
      ],
      featured: false
    },
    {
      id: 6,
      title: "Decorative Iron Garden Gate",
      description: "Looking for a blacksmith to create a decorative iron gate for our garden entrance. Interested in traditional scrollwork with modern touches. The gate should be both beautiful and functional, welcoming visitors to our garden sanctuary.",
      client: {
        name: "Alex Thompson",
        avatar: "https://i.pravatar.cc/50?img=25",
        rating: 4.8,
        reviews: 28,
        verified: true,
        memberSince: "2021",
        location: "Bozeman, MT"
      },
      category: "Metalworking & Blacksmithing",
      budget: {
        min: 1500,
        max: 3000,
        type: "fixed"
      },
      deadline: "7 weeks",
      skills: ["Blacksmithing", "Ironwork", "Garden Gates", "Scrollwork", "Traditional Forging"],
      postedTime: "12 hours ago",
      proposals: 11,
      urgency: "low",
      requirements: [
        "Traditional blacksmithing experience",
        "Portfolio of decorative ironwork",
        "Gate design and installation knowledge",
        "Weather-resistant finishing techniques"
      ],
      featured: true
    }
  ];

  const filteredRequests = jobRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = !selectedCategory || selectedCategory === 'All Categories' || 
                           request.category === selectedCategory;
    const matchesBudget = (request.budget.min >= budgetRange[0] && request.budget.min <= budgetRange[1]) ||
                         (request.budget.max >= budgetRange[0] && request.budget.max <= budgetRange[1]);
    
    return matchesSearch && matchesCategory && matchesBudget;
  });

  const handleSaveRequest = (requestId) => {
    const newSaved = new Set(savedRequests);
    if (newSaved.has(requestId)) {
      newSaved.delete(requestId);
    } else {
      newSaved.add(requestId);
    }
    setSavedRequests(newSaved);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const formatBudget = (budget) => {
    if (budget.type === 'monthly') {
      return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}/month`;
    }
    return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}`;
  };

  // Map categories to simple profession names
  const getCategoryProfession = (category) => {
    const categoryMap = {
      'Woodworking & Carpentry': 'Carpenter',
      'Pottery & Ceramics': 'Potter',
      'Jewelry Making': 'Jeweler',
      'Textile & Fiber Arts': 'Textile Artist',
      'Metalworking & Blacksmithing': 'Blacksmith',
      'Painting & Fine Arts': 'Artist',
      'Leatherworking': 'Leather Artisan',
      'Glassblowing & Glasswork': 'Glass Artist',
      'Stone Carving & Sculpture': 'Sculptor',
      'Bookbinding & Paper Arts': 'Bookbinder',
      'Tailoring & Sewing': 'Tailor',
      'Plumbing': 'Plumber',
      'Electrical Work': 'Electrician',
      'Babysitting & Childcare': 'Babysitter',
      'Gardening & Landscaping': 'Gardener',
      'Photography': 'Photographer',
      'Music & Audio': 'Musician',
      'Web Development': 'Developer',
      'Graphic Design': 'Designer',
      'Writing & Translation': 'Writer',
      'Digital Marketing': 'Marketer',
      'Data Analysis': 'Analyst',
      'Mobile Development': 'Developer',
      'Business Consulting': 'Consultant'
    };
    return categoryMap[category] || 'Artisan';
  };

  const RequestCard = ({ request }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
          }
        }}
        onClick={() => navigate(`/requests/${request.id}`)}
      >
        {request.featured && (
          <Chip
            label="FEATURED"
            size="small"
            sx={{ 
              position: 'absolute', 
              top: 8, 
              right: 8,
              bgcolor: '#4caf50',
              color: 'white',
              fontWeight: 700,
              zIndex: 2,
              fontSize: '0.7rem'
            }}
          />
        )}

        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flexGrow: 1 }}>
              {/* New Category-based Main Heading */}
              <Typography 
                variant="h5" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 1,
                  color: 'primary.main',
                  lineHeight: 1.2
                }}
              >
                {getCategoryProfession(request.category)} Needed!
              </Typography>
              
              {/* Original Title as Subheading */}
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 500, 
                  mb: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  lineHeight: 1.3,
                  color: 'text.primary',
                  fontSize: '1rem'
                }}
              >
                {request.title}
              </Typography>
            </Box>
            <IconButton 
              size="small" 
              onClick={(e) => {
                e.stopPropagation();
                handleSaveRequest(request.id);
              }}
              sx={{ ml: 1 }}
            >
              {savedRequests.has(request.id) ? 
                <Bookmark color="primary" /> : 
                <BookmarkBorder />
              }
            </IconButton>
          </Box>

          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mb: 2,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.5
            }}
          >
            {request.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Avatar src={request.client.avatar} sx={{ width: 32, height: 32 }} />
            <Box sx={{ flexGrow: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {request.client.name}
                </Typography>
                {request.client.verified && (
                  <Verified sx={{ fontSize: 16, color: 'primary.main' }} />
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Star sx={{ fontSize: 14, color: 'warning.main' }} />
                <Typography variant="caption" sx={{ fontWeight: 500 }}>
                  {request.client.rating}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  ({request.client.reviews} reviews)
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
            {request.skills.slice(0, 4).map((skill) => (
              <Chip 
                key={skill} 
                label={skill} 
                size="small" 
                variant="outlined"
                sx={{ fontSize: '0.7rem', height: 20 }}
              />
            ))}
            {request.skills.length > 4 && (
              <Typography variant="caption" color="text.secondary">
                +{request.skills.length - 4} more
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AttachMoney sx={{ fontSize: 16, color: 'success.main' }} />
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.main' }}>
                {formatBudget(request.budget)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Schedule sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {request.deadline}
              </Typography>
            </Box>
            <Chip 
              label={request.urgency.toUpperCase()} 
              size="small" 
              color={getUrgencyColor(request.urgency)}
              sx={{ fontSize: '0.7rem' }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: 'text.secondary' }}>
            <AccessTime sx={{ fontSize: 14 }} />
            <Typography variant="caption">
              Posted {request.postedTime}
            </Typography>
            <Person sx={{ fontSize: 14, ml: 1 }} />
            <Typography variant="caption">
              {request.proposals} proposals
            </Typography>
            <LocationOn sx={{ fontSize: 14, ml: 1 }} />
            <Typography variant="caption">
              {request.client.location}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Category: {request.category}
              </Typography>
            </Box>
            <Button 
              variant="contained" 
              size="small"
              startIcon={<Send />}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/requests/${request.id}/proposal`);
              }}
            >
              Send Proposal
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/" sx={{ textDecoration: 'none' }}>
          Home
        </Link>
        <Typography color="text.primary">Craft Projects</Typography>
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
            Discover Craft Projects
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
            Browse artisan requests and showcase your craftsmanship
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {filteredRequests.length} active projects • Connecting artisans with passionate clients
          </Typography>
        </Box>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Search craft projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Grid>
            
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Category"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  sx={{ borderRadius: 2 }}
                >
                  {categories.map((category) => (
                    <MenuItem key={category.name} value={category.name}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <span>{category.name}</span>
                        <Chip label={category.count} size="small" />
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography variant="body2" gutterBottom>
                Budget: ${budgetRange[0].toLocaleString()} - ${budgetRange[1].toLocaleString()}
              </Typography>
              <Slider
                value={budgetRange}
                onChange={(e, newValue) => setBudgetRange(newValue)}
                valueLabelDisplay="auto"
                min={0}
                max={10000}
                step={250}
                sx={{
                  '& .MuiSlider-thumb': {
                    width: 20,
                    height: 20,
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} md={2}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<FilterList />}
                sx={{ height: 56, borderRadius: 2 }}
              >
                More Filters
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Results Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {filteredRequests.length} Craft Projects Available
          </Typography>
          {selectedCategory && selectedCategory !== 'All Categories' && (
            <Typography variant="body2" color="text.secondary">
              in {selectedCategory}
            </Typography>
          )}
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Sort by</InputLabel>
            <Select
              value={sortBy}
              label="Sort by"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="budget_high">Highest Budget</MenuItem>
              <MenuItem value="budget_low">Lowest Budget</MenuItem>
              <MenuItem value="proposals">Fewest Proposals</MenuItem>
              <MenuItem value="urgent">Most Urgent</MenuItem>
            </Select>
          </FormControl>

          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="grid">
              <GridView />
            </ToggleButton>
            <ToggleButton value="list">
              <ViewList />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Requests Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {filteredRequests.map((request) => (
            <Grid item xs={12} sm={6} md={4} key={request.id}>
              <RequestCard request={request} />
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Pagination */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <Pagination 
          count={Math.ceil(filteredRequests.length / 12)} 
          page={currentPage} 
          onChange={(e, page) => setCurrentPage(page)}
          color="primary"
          size="large"
          showFirstButton
          showLastButton
        />
      </Box>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Paper 
          sx={{ 
            p: 6, 
            mt: 8, 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #6139AD 0%, #8B5FD6 100%)',
            color: 'white',
            borderRadius: 3
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Ready to Share Your Craft?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of artisans earning money doing what they love
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large" 
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main',
                '&:hover': { bgcolor: 'grey.100' },
                px: 4
              }}
              href="/register"
            >
              Join as Artisan
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ 
                borderColor: 'white', 
                color: 'white',
                '&:hover': { borderColor: 'grey.100', bgcolor: 'rgba(255,255,255,0.1)' },
                px: 4
              }}
              href="/requests/create"
            >
              Post a Project
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default RequestsPage;
