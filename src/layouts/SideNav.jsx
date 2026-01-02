
import {
    Box,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from "@mui/material";

import {
    Collapse,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import logoImg from "../styles/assets/images/myLogo.png";

const drawerWidth = 260;

export default function SideNav({
    navItems,
    activePath,
    onNavigate,
    isMobile,
    mobileOpen,
    onClose,
}) {
    const [openPatients, setOpenPatients] = useState(false);
    const navigate = useNavigate();
    const DrawerContent = (
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <Toolbar sx={{ gap: 1 }}>
                <Box
                    component="img"
                    src={logoImg}
                    alt="ClinicFlow"
                    sx={{ width: 140, height: 100, borderRadius: 0 }}
                />
                <Box>
                    {/* <Typography fontWeight={700}>ClinicFlow</Typography> */}
                    {/* <Typography variant="caption" color="text.secondary">
                        Patient Records
                    </Typography> */}
                </Box>
            </Toolbar>

            
            
            <List>
                {navItems.map((item) => (
                    <div key={item.label}>
                        <ListItemButton
                            onClick={() => {
                                if (item.children) {
                                    setOpenPatients(!openPatients);
                                } else {
                                    navigate(item.path);
                                }
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText primary={item.label} />
                            {item.children && (openPatients ? <ExpandLess /> : <ExpandMore />)}
                        </ListItemButton>

                        {item.children && (
                            <Collapse in={openPatients} timeout="auto" unmountOnExit>
                                <List component="div" disablePadding>
                                    {item.children.map((child) => (
                                        <ListItemButton
                                            key={child.label}
                                            sx={{ pl: 4 }}
                                            onClick={() => navigate(child.path)}
                                        >
                                            <ListItemIcon>{child.icon}</ListItemIcon>
                                            <ListItemText primary={child.label} />
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Collapse>
                        )}
                    </div>
                ))}
            </List>
            
            <Box sx={{ flex: 1 }} />
            <Divider />
            <Box sx={{ p: 2 }}>
                <Typography variant="caption" color="text.secondary">
                    © {new Date().getFullYear()} ClinicFlow
                </Typography>
            </Box>
        </Box>
    );

    return (
        <>
            {!isMobile ? (
                <Drawer
                    variant="permanent"
                    sx={{
                        width: drawerWidth,
                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                            boxSizing: "border-box",
                        },
                    }}
                >
                    {DrawerContent}
                </Drawer>
            ) : (
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={onClose}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: drawerWidth,
                        },
                    }}
                >
                    {DrawerContent}
                </Drawer>
            )}
        </>
    );
}

export { drawerWidth };
