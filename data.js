/* =========================================================
   SITE DATA — edit this file only to update the website
   ---------------------------------------------------------
   • Images go in assets/img/
   • CV file goes in files/cv.pdf
   • To add a job, certificate or skill: copy a { ... } block in
     its list and edit it (keep the comma , between blocks)
   ========================================================= */

window.SITE_DATA = {

  /* ---------- Profile ---------- */
  profile: {
    name: "Abdelhmeed Salih",
    fullName: "Abdelhmeed Adil Abdelhmeed Salih",
    title: "Senior Network Engineer",
    subtitle: "Network Support · IT Infrastructure",
    location: "Riyadh, Saudi Arabia",
    // Put your photo at assets/img/profile.jpg — until then your initial is shown
    photo: "assets/img/profile.jpg",
    cv: "files/cv.pdf",
    summary:
      "Senior Network and IT Support Engineer with 17+ years of experience supporting enterprise networks, servers, end-user services, and IT infrastructure in Saudi Arabia and Sudan. Hands-on background in Cisco routing and switching, VLANs, OSPF and EIGRP, firewalls, VPN connectivity, Windows Server, Microsoft 365, VMware, storage, and backup solutions. Experienced in network monitoring, troubleshooting, root cause analysis, infrastructure rollouts, vendor coordination, IT asset management, and leading IT operations teams.",
    highlights: [
      { value: "17+", label: "Years of experience" },
      { value: "CCNA", label: "Cisco certified" },
      { value: "3-2-1", label: "Backup strategy" }
    ]
  },

  /* ---------- Contact ---------- */
  contact: {
    // WhatsApp number in international format, digits only
    whatsapp: "966553821066",
    whatsappMessage: "Hello Abdelhmeed, I saw your website and would like to get in touch.",
    phone: "+966553821066",
    email: "hameido@live.com",
    linkedin: "https://www.linkedin.com/in/abdelhmeed-salih-4214272a3/",
    github: "" // add your GitHub profile link if you want it shown
  },

  /* ---------- Experience (newest first) ---------- */
  experience: [
    {
      role: "Network Engineer",
      org: "Unicon Holding",
      place: "Riyadh, Saudi Arabia",
      period: "April 2026 – Present",
      points: [
        "Manage the UniFi Cloud Gateway firewall and VPN access for remote users.",
        "Administer Synology NAS storage, shared folders, and user permissions.",
        "Manage Microsoft 365 users and accounts, including account backup.",
        "Monitor and manage server backup operations.",
        "Provide daily helpdesk support and troubleshoot hardware, software, and network issues.",
        "Prepare laptops and install operating systems and essential applications for new employees.",
        "Manage AutoCAD software licenses and the biometric attendance system."
      ]
    },
    {
      role: "Head of IT Department",
      org: "CAP France BAT SA",
      place: "",
      period: "March 2025 – March 2026",
      points: [
        "Supervised the IT team, assigned work, and monitored daily operations.",
        "Planned IT requirements for construction sites to ensure staff had a complete, working IT environment.",
        "Prepared equipment lists, checked stock, and coordinated procurement for required IT equipment.",
        "Obtained and compared supplier quotations and coordinated purchases.",
        "Managed procurement for wired and wireless networks, servers, CCTV, attendance systems, printers, photocopiers, and plotters.",
        "Supervised equipment installation, configuration, and testing.",
        "Continued overseeing networks, servers, security, and backups while delegating routine support and device setup.",
        "Managed IT assets, including equipment allocation, employee clearances, and retirement of damaged or outdated devices."
      ]
    },
    {
      role: "Network Engineer",
      org: "CAP France BAT SA",
      place: "",
      period: "June 2015 – February 2025",
      points: [
        "Configured and maintained wired and wireless networks, Cisco switches, VLANs, and connectivity between construction sites and head office.",
        "Monitored network and server performance with PRTG and resolved availability and connectivity issues.",
        "Managed Sophos UTM firewalls and connected sites using Sophos RED VPN devices.",
        "Administered physical and virtual servers using VMware ESXi and vCenter.",
        "Managed Windows Server services, including Active Directory, DNS, DHCP, Group Policy, and Exchange Server 2016.",
        "Managed Microsoft 365 accounts and licenses and synchronized on-premises Active Directory with Microsoft Entra ID.",
        "Administered Synology NAS systems, shared folders, permissions, Active Directory integration, and data replication.",
        "Implemented and maintained backups using Veeam, Synology Active Backup for Business, Snapshot Replication, Hyper Backup, and Synology C2, following the 3-2-1 backup strategy.",
        "Managed email archiving with GFI Archiver.",
        "Configured and maintained Avaya IP Office 500 telephony systems across sites.",
        "Maintained CCTV systems using Synology Surveillance Station, AXIS, and Hikvision, and administered Suprema access control and attendance systems."
      ]
    },
    {
      role: "Network Engineer",
      org: "TechnoGate IT Company",
      place: "",
      period: "January 2015 – March 2015",
      points: [
        "Planned, designed, installed, and configured LAN, VLAN, and WAN networks.",
        "Configured Cisco Catalyst 6509-E core switches and Catalyst 3560, 3650 PoE, and 3750-X switches.",
        "Configured Cisco 5508 Wireless LAN Controllers and wireless access points.",
        "Implemented network security for wired, wireless, and WAN environments."
      ]
    },
    {
      role: "Network and Support Engineer",
      org: "Taxation Chamber of Sudan",
      place: "",
      period: "October 2008 – October 2014",
      points: [
        "Installed and maintained Cisco routers and switches for LAN and WAN connectivity.",
        "Configured VLANs on Cisco Catalyst 2950 and 2960 switches.",
        "Connected branches using static routing, OSPF, and EIGRP and resolved network connectivity issues.",
        "Administered Windows Server 2003 and 2008, Active Directory, DNS, DHCP, Group Policy, and user accounts.",
        "Administered Microsoft Exchange Server 2003 and supported email users.",
        "Configured Netasq firewalls, including filtering rules, NAT, and high availability.",
        "Managed shared files, printers, and user access permissions.",
        "Provided helpdesk support and resolved hardware, software, printer, and network issues."
      ]
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "B.Sc. (Honors) in Electrical and Electronic Engineering (Computer Engineering)",
      org: "University of Science and Technology",
      period: "2003 – 2007"
    }
  ],

  /* ---------- Certifications & Training ---------- */
  certifications: [
    { name: "Cisco Certified Network Associate (CCNA)", year: "2013" },
    { name: "CCNP self-study, including exam topics", year: "" },
    { name: "Diploma in Telecommunications Professional, Excellent grade — Sudatel Telecommunications Academy", year: "2010" },
    { name: "Netasq Administrator and Netasq Expert Training — iaxcess Training Center, Amman, Jordan", year: "2014" },
    { name: "Windows Server 2016 Active Directory", year: "" },
    { name: "Exchange Server 2016", year: "" },
    { name: "Axis Communications Academy Fundamentals Training", year: "2019" },
    { name: "Axis Communications Academy Axis Video Management Software", year: "2019" }
  ],

  /* ---------- Core Skills ---------- */
  skills: [
    { group: "Enterprise Networking", items: ["LAN/WAN", "Cisco routers and switches", "VLANs", "Routing and switching", "OSPF", "EIGRP", "Wired and wireless networks"] },
    { group: "Network Security", items: ["Sophos UTM", "Netasq firewalls", "VPNs", "NAT", "Firewall rules", "Remote access"] },
    { group: "Network Services", items: ["TCP/IP", "DNS", "DHCP", "Active Directory", "Group Policy", "Microsoft Entra ID synchronization"] },
    { group: "Systems and Cloud", items: ["Windows Server", "VMware ESXi", "vCenter", "Microsoft 365", "Exchange Server"] },
    { group: "Monitoring and Support", items: ["PRTG", "Incident troubleshooting", "Root cause analysis", "Helpdesk and user support"] },
    { group: "Storage and Backup", items: ["Synology NAS", "Veeam", "Synology Active Backup for Business", "Hyper Backup", "Snapshot Replication", "Synology C2", "3-2-1 backup strategy"] },
    { group: "Other Infrastructure", items: ["Avaya IP Office", "CCTV", "Access control", "Attendance systems", "IT asset management", "Vendor and ISP coordination"] },
    { group: "Leadership", items: ["IT team supervision", "Site infrastructure planning", "Procurement", "Equipment installation and testing"] }
  ],

  /* ---------- Additional Information ---------- */
  additional: [
    { label: "Languages", value: "Arabic (native); English" },
    { label: "Iqama", value: "Transferable" },
    { label: "Driving licence", value: "Saudi Arabia" },
    { label: "Marital Status", value: "Married" }
  ]
};
