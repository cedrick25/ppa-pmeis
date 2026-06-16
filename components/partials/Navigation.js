import Link from "next/link"
import { useRouter } from "next/router"
import { useSession } from "next-auth/react"
import cn from "classnames"
import { useState } from "react"
import ChevronRight from "./icons/ChevronRight"
import { USER_ACCESS } from "../../utils/access"

const Navigation = () => {
  const { data: session } = useSession()
  const router = useRouter()
  const paths = router.pathname.split("/")

  const navItems = [
    {
      link: "/dashboard",
      title: "Dashboard",
    },
    {
      link: "/personnel",
      title: "Personnel",
      roles: USER_ACCESS.PERSONNEL.VIEW,
    },
    {
      link: "/audit-trail",
      title: "Audit Trail",
      roles: USER_ACCESS.AUDIT_TRAIL.VIEW,
    },
    {
      link: "/clients",
      title: "Clients",
      roles: USER_ACCESS.CLIENTS.VIEW,
    },
    {
      link: "/session-activities",
      title: "Session Activities",
      roles: USER_ACCESS.SESSION_ACTIVITIES.VIEW,
    },
    {
      link: "/restorative-justice",
      title: "Restorative Justice",
      roles: [
        ...USER_ACCESS.RJ_ACTIVITIES.VIEW,
        ...USER_ACCESS.RJ_PROCESS_CONDUCTED.VIEW,
        ...USER_ACCESS.RJ_RESTITUTIONS.VIEW,
      ],
      children: [
        {
          link: "/processes-conducted",
          title: "Processes Conducted",
          roles: USER_ACCESS.RJ_PROCESS_CONDUCTED.VIEW,
        },
        {
          link: "/activities-intervention",
          title: "Activities",
          roles: USER_ACCESS.RJ_ACTIVITIES.VIEW,
        },
        {
          link: "/restitutions",
          title: "Restitutions",
          roles: USER_ACCESS.RJ_RESTITUTIONS.VIEW,
        },
      ],
    },
    {
      link: "/volunteerism",
      title: "Volunteerism",
      roles: [
        ...USER_ACCESS.VOLUNTEERS.VIEW,
        ...USER_ACCESS.SUPERVISION_ACTIVITIES.VIEW,
        ...USER_ACCESS.ASSOCIATION_ACTIVITIES.VIEW,
      ],
      children: [
        {
          link: "/volunteers",
          title: "Volunteers",
          roles: USER_ACCESS.VOLUNTEERS.VIEW,
        },
        {
          link: "/supervision-activities",
          title: "Supervision Activities",
          roles: USER_ACCESS.SUPERVISION_ACTIVITIES.VIEW,
        },
        {
          link: "/association-activities",
          title: "Association Activities",
          roles: USER_ACCESS.ASSOCIATION_ACTIVITIES.VIEW,
        },
      ],
    },
    {
      link: "/support-programs",
      title: "Support Programs",
      roles: USER_ACCESS.SUPPORT_PROGRAMS.VIEW,
    },
    {
      link: "/capability-building",
      title: "Capability Building",
      roles: [...USER_ACCESS.CB_PERSONNEL.VIEW, ...USER_ACCESS.CB_VPA.VIEW],
      children: [
        {
          link: "/cb-personnel",
          title: "Personnel",
          roles: USER_ACCESS.CB_PERSONNEL.VIEW,
        },
        {
          link: "/cb-vpa",
          title: "VPA",
          roles: USER_ACCESS.CB_VPA.VIEW,
        },
      ],
    },
    {
      link: "/social-marketing",
      title: "Social Marketing",
      roles: [
        ...USER_ACCESS.INFORMATION_DISSEMINATION.VIEW,
        ...USER_ACCESS.MEETINGS_PARTICIPATIONS.VIEW,
        ...USER_ACCESS.TECHNICAL_ASSISTANCE.VIEW,
      ],
      children: [
        {
          link: "/information-dissemination",
          title: "Information Dissemination",
          roles: USER_ACCESS.INFORMATION_DISSEMINATION.VIEW,
        },
        {
          link: "/meetings-participations",
          title: "Meetings / Participations",
          roles: USER_ACCESS.MEETINGS_PARTICIPATIONS.VIEW,
        },
        {
          link: "/technical-assistance",
          title: "Technical Assistance",
          roles: USER_ACCESS.TECHNICAL_ASSISTANCE.VIEW,
        },
      ],
    },
    {
      link: "/resource-mobilization",
      title: "Resource Mobilization",
      roles: USER_ACCESS.RESOURCE_MOBILIZATION.VIEW,
    },
    {
      link: "/program-materials",
      title: "Program and Materials",
      roles: USER_ACCESS.PROGRAMS_AND_MATERIALS.VIEW,
    },
    {
      link: "/support-function",
      title: "Support Function",
      roles: [
        ...USER_ACCESS.JAIL_DECONGESTION_SERVICES.VIEW,
        ...USER_ACCESS.SPECIAL_ASSIGNMENTS.VIEW,
      ],
      children: [
        {
          link: "/jail-decongestion",
          title: (
            <span>
              Jail Decongestion <br />
              Services / Activities
            </span>
          ),
          roles: USER_ACCESS.JAIL_DECONGESTION_SERVICES.VIEW,
        },
        {
          link: "/special-assignment",
          title: (
            <span>
              Special Assignments /<br />
              Miscellaneous Activities
            </span>
          ),
          roles: USER_ACCESS.SPECIAL_ASSIGNMENTS.VIEW,
        },
      ],
    },
    {
      link: "/support-of-ro-to-fo",
      title: "Financial/Material Support of Regional Office to Field Office",
      roles: USER_ACCESS.FINANCIAL_MATERIAL_SUPPORT.VIEW,
    },
    {
      link: "/generate-reports",
      title: "Generate Reports",
      roles: [
        ...USER_ACCESS.FIELD_OFFICE_IQPR,
        ...USER_ACCESS.VPA_MONITORING,
        ...USER_ACCESS.VPA_SOCIO_DEMOGRAPHIC,
        ...USER_ACCESS.VPA_DATABASE,
        ...USER_ACCESS.VPA_ID,
        ...USER_ACCESS.FIELD_OFFICE_IQPR_SUMMARY,
        ...USER_ACCESS.REGIONAL_OFFICE_IQPR_CONSOLIDATION,
        ...USER_ACCESS.AGENCY_IQPR,
      ],
      children: [
        {
          link: "/field-office-iqpr",
          title: "Field Office IQPR",
          // title: 'Field Office Integrated Quarterly Performance Report',
          roles: USER_ACCESS.FIELD_OFFICE_IQPR,
        },
        {
          link: "/tc7-history",
          title: "TC.I.A.7 (Computation) History",
          // title: 'Field Office Integrated Quarterly Performance Report',
          roles: USER_ACCESS.FIELD_OFFICE_IQPR,
        },
        {
          link: "/reports/vpa-monitoring",
          title: "VPA Monitoring",
          roles: USER_ACCESS.VPA_MONITORING,
        },
        {
          link: "/reports/vpa-socio-demographic",
          title: "VPA Socio Demographic",
          roles: USER_ACCESS.VPA_SOCIO_DEMOGRAPHIC,
        },
        {
          link: "/reports/vpa-database",
          title: "VPA Database",
          roles: USER_ACCESS.VPA_DATABASE,
        },
        {
          link: "/reports/vpa-id",
          title: "VPA ID",
          roles: USER_ACCESS.VPA_ID,
        },
        {
          link: "/field-office-iqpr-summary-form",
          title: "Field Office IQPR Summary Form",
          roles: USER_ACCESS.FIELD_OFFICE_IQPR_SUMMARY,
        },
        {
          link: "/regional-office-iqpr-consolidation-form",
          title: "Regional Office IQPR Consolidation Form",
          roles: USER_ACCESS.REGIONAL_OFFICE_IQPR_CONSOLIDATION,
        },
        {
          link: "/agency-iqpr-consolidation-form",
          title: "Agency IQPR Consolidation Form",
          roles: USER_ACCESS.AGENCY_IQPR,
        },
      ],
    },
    {
      link: "/system-settings",
      title: "System Settings",
      roles: [
        ...USER_ACCESS.QUARTERS,
        ...USER_ACCESS.SESSION_ACTIVITY_TITLES,
        ...USER_ACCESS.VENUES,
        ...USER_ACCESS.POSITIONS,
        ...USER_ACCESS.OFFENSES,
        ...USER_ACCESS.REPORT_CODES,
      ],
      children: [
        {
          link: "/quarters",
          title: "Quarters",
          roles: USER_ACCESS.QUARTERS,
        },
        {
          link: "/session-activity-titles",
          title: "Session Activity Titles",
          roles: USER_ACCESS.SESSION_ACTIVITY_TITLES,
        },
        {
          link: "/venues",
          title: "Venues",
          roles: USER_ACCESS.VENUES,
        },
        {
          link: "/positions",
          title: "Positions",
          roles: USER_ACCESS.POSITIONS,
        },
        {
          link: "/offenses",
          title: "Offenses",
          roles: USER_ACCESS.OFFENSES,
        },
        {
          link: "/report-codes",
          title: "Report Codes",
          roles: USER_ACCESS.REPORT_CODES,
        },
      ],
    },
  ]
  const collapsibleItems = {}

  navItems.forEach((n) => {
    if (n?.children?.length > 0) collapsibleItems[n.title] = true
  })
  const [isCollapsed, setIsCollapsed] = useState(collapsibleItems)

  var mapItems = (items, isChildren = false) =>
    items.map(
      (item, i) =>
        // (item.roles ? Object.values(item.roles).every(x => session?.user?.roles.includes(x)) : true)
        (item.roles
          ? //   Object.values(item.roles).every(
            //       (x) =>
            //         session?.user?.roles &&
            //         Object.values(session.user.roles).indexOf(x) > -1
            //     )
            item.roles.includes(session?.userRole)
          : true) && (
          <Link
            href={!item.children ? item.link : "javascript:;"}
            key={item.link}
            scroll={false}
          >
            <div>
              <div
                className={cn(
                  "flex items-center mx-3 px-3 py-3 mb-1 rounded text-sm font-semibold focus:outline-none transition-colors duration-150 -rounded-md",
                  {
                    "text-gray-800":
                      !isChildren && router.pathname !== item.link,
                    "bg-emerald-500 text-white":
                      ((!item.children || item.children.length <= 0) &&
                        router.pathname === item.link) ||
                      `/${paths[1]}/${paths[2]}` === item.link,
                    "bg-white text-gray-500":
                      router.pathname !== item.link || item.children,
                    // 'hover:bg-gray-100 cursor-pointer': !item.children || item.children.length <= 0,
                    "hover:bg-emerald-500 hover:scale-105 transform hover:opacity-90 hover:text-white cursor-pointer": true,
                  }
                )}
                onClick={() =>
                  item.children &&
                  setIsCollapsed({
                    ...collapsibleItems,
                    [item.title]: !isCollapsed[item.title],
                  })
                }
              >
                {/* {item.icon} */}
                {item.title}
                {item.children && (
                  <ChevronRight
                    className={cn("h-4 w-4 transform rotate-90 ml-1", {
                      // '-rotate-90': !(!item.children.find(x => x.link === `/${paths[1]}`) && isCollapsed[item.title])
                    })}
                  />
                )}
              </div>
              {item.children && (
                <div
                  className={cn(
                    "ml-5 transition-all duration-1000 ease-in delay-700",
                    {
                      // 'hidden': !item.children.find(x => x.link === `/${paths[1]}`) && isCollapsed[item.title]
                      hidden:
                        !item.children.find(
                          (x) => x.link === router.pathname
                        ) && isCollapsed[item.title],
                    }
                  )}
                >
                  {mapItems(item.children, true)}
                </div>
              )}
            </div>
          </Link>
        )
    )

  return mapItems(navItems)
}

export default Navigation
