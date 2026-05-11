'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  CMI_PROPOSITION_1_SAMPLE,
  CMI_PROPOSITION_2_SAMPLE,
  CMI_PROPOSITION_3_SAMPLE,
} from '@/lib/cmi-sample-data'

interface PropositionShellProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function PropositionShell({ title, isOpen, onToggle, children }: PropositionShellProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4 shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50 rounded-t-lg transition-colors text-left"
      >
        <span className="text-base font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && <div className="px-2 pb-4 bg-white rounded-b-lg">{children}</div>}
    </div>
  )
}

const thCust = 'bg-[#FFF8DC] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top'
const thContact = 'bg-[#B0E0E6] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top whitespace-normal'
const thBuying = 'bg-[#98D8E8] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top'
const thPurchase = 'bg-[#DDA0DD] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top'
const thSolution = 'bg-[#B8E0D2] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top'
const thCmi = 'bg-[#87CEEB] border border-gray-300 px-2 py-2 text-left text-[11px] font-semibold text-black align-top'
const td =
  'border border-gray-300 px-2 py-1.5 text-xs text-black align-top whitespace-normal max-w-[220px]'
const grpBannerCust = 'bg-[#E8C4A0] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black'
const grpBannerContact = 'bg-[#87CEEB] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black'

export default function CustomerIntelligenceDatabase() {
  const [open, setOpen] = useState<number | null>(1)

  const toggle = (num: number) => setOpen((o) => (o === num ? null : num))

  return (
    <div className="w-full">
      <PropositionShell
        title="Proposition 1 — Basic"
        isOpen={open === 1}
        onToggle={() => toggle(1)}
      >
        <div className="overflow-x-auto">
          <table className="min-w-max border-collapse text-black">
            <thead>
              <tr>
                <th className={`${grpBannerCust} min-w-[48px]`}>S.No.</th>
                <th colSpan={6} className={grpBannerCust}>
                  Customer Information
                </th>
                <th colSpan={6} className={grpBannerContact}>
                  Contact Details
                </th>
              </tr>
              <tr>
                <th className={`${thCust} max-w-[40px]`}>S.No.</th>
                <th className={thCust}>Customer Name / Company Name</th>
                <th className={thCust}>Business Overview</th>
                <th className={thCust}>
                  Customer Type (Youth Sports Clubs / Leagues / Schools & Colleges / Sports Academies / Tournament Organizers /
                  Recreation Departments / Sports Facilities / Camps & Clinics / Governing Bodies / Multi-Sport Organizations)
                </th>
                <th className={thCust}>
                  Sports / Program Focus (Soccer / Baseball / Basketball / Football / Hockey / Volleyball / Lacrosse / Tennis /
                  Swimming / Multi-Sport / Camps & Clinics)
                </th>
                <th className={thCust}>Total Annual Revenue / Annual Operating Budget (US$ Million)</th>
                <th className={thCust}>Customer Size / Scale</th>
                <th className={thContact}>Key Contact Person</th>
                <th className={thContact}>Designation / Role</th>
                <th className={thContact}>Email Address</th>
                <th className={thContact}>Phone / WhatsApp Number</th>
                <th className={thContact}>LinkedIn Profile</th>
                <th className={thContact}>Website URL</th>
              </tr>
            </thead>
            <tbody>
              {CMI_PROPOSITION_1_SAMPLE.map((r, idx) => (
                <tr key={r.sNo} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className={`${td} text-center max-w-[40px]`}>{r.sNo}</td>
                  <td className={td}>{r.customerName}</td>
                  <td className={td}>{r.businessOverview}</td>
                  <td className={td}>{r.customerType}</td>
                  <td className={td}>{r.sportProgramFocus}</td>
                  <td className={td}>{r.revenueBudgetUsdM}</td>
                  <td className={td}>{r.customerSizeScale}</td>
                  <td className={td}>{r.contactPerson}</td>
                  <td className={td}>{r.designationRole}</td>
                  <td className={`${td} text-blue-700`}>
                    <a href={`mailto:${r.email}`} className="hover:underline break-all">
                      {r.email}
                    </a>
                  </td>
                  <td className={td}>{r.phoneWhatsapp}</td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.linkedin.startsWith('http')
                          ? r.linkedin
                          : `https://${r.linkedin.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.linkedin}
                    </a>
                  </td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.websiteUrl.startsWith('http')
                          ? r.websiteUrl
                          : `https://${r.websiteUrl.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.websiteUrl}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PropositionShell>

      <PropositionShell title="Proposition 2 — Advance" isOpen={open === 2} onToggle={() => toggle(2)}>
        <div className="overflow-x-auto">
          <table className="min-w-max border-collapse text-black">
            <thead>
              <tr>
                <th className={`${grpBannerCust} min-w-[48px]`}>S.No.</th>
                <th colSpan={6} className={grpBannerCust}>
                  Customer Information
                </th>
                <th colSpan={6} className={grpBannerContact}>
                  Contact Details
                </th>
                <th colSpan={4} className="bg-[#7EC8E3] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-black">
                  Sports Management Software Buying Drivers
                </th>
              </tr>
              <tr>
                <th className={`${thCust} max-w-[40px]`}>S.No.</th>
                <th className={thCust}>Customer Name / Company Name</th>
                <th className={thCust}>Business Overview</th>
                <th className={thCust}>
                  Customer Type (Youth Sports Clubs / Leagues / Schools & Colleges / Sports Academies / Tournament Organizers /
                  Recreation Departments / Sports Facilities / Camps & Clinics / Governing Bodies / Multi-Sport Organizations)
                </th>
                <th className={thCust}>
                  Sports / Program Focus (Soccer / Baseball / Basketball / Football / Hockey / Volleyball / Lacrosse / Tennis /
                  Swimming / Multi-Sport / Camps & Clinics)
                </th>
                <th className={thCust}>Total Annual Revenue / Annual Operating Budget (US$ Million)</th>
                <th className={thCust}>Customer Size / Scale</th>
                <th className={thContact}>Key Contact Person</th>
                <th className={thContact}>Designation / Role</th>
                <th className={thContact}>Email Address</th>
                <th className={thContact}>Phone / WhatsApp Number</th>
                <th className={thContact}>LinkedIn Profile</th>
                <th className={thContact}>Website URL</th>
                <th className={thBuying}>Key Software Buying Criteria</th>
                <th className={thBuying}>Core Sports Administration Pain Points</th>
                <th className={thBuying}>Current Digital Maturity Level</th>
                <th className={thBuying}>User Base / Participant Volume</th>
              </tr>
            </thead>
            <tbody>
              {CMI_PROPOSITION_2_SAMPLE.map((r, idx) => (
                <tr key={r.sNo} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className={`${td} text-center`}>{r.sNo}</td>
                  <td className={td}>{r.customerName}</td>
                  <td className={td}>{r.businessOverview}</td>
                  <td className={td}>{r.customerType}</td>
                  <td className={td}>{r.sportProgramFocus}</td>
                  <td className={td}>{r.revenueBudgetUsdM}</td>
                  <td className={td}>{r.customerSizeScale}</td>
                  <td className={td}>{r.contactPerson}</td>
                  <td className={td}>{r.designationRole}</td>
                  <td className={`${td} text-blue-700`}>
                    <a href={`mailto:${r.email}`} className="hover:underline break-all">
                      {r.email}
                    </a>
                  </td>
                  <td className={td}>{r.phoneWhatsapp}</td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.linkedin.startsWith('http')
                          ? r.linkedin
                          : `https://${r.linkedin.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.linkedin}
                    </a>
                  </td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.websiteUrl.startsWith('http')
                          ? r.websiteUrl
                          : `https://${r.websiteUrl.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.websiteUrl}
                    </a>
                  </td>
                  <td className={td}>{r.buyingCriteria}</td>
                  <td className={td}>{r.painPoints}</td>
                  <td className={td}>{r.digitalMaturity}</td>
                  <td className={td}>{r.userBaseVolume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PropositionShell>

      <PropositionShell title="Proposition 3 — Premium" isOpen={open === 3} onToggle={() => toggle(3)}>
        <div className="overflow-x-auto">
          <table className="min-w-max border-collapse text-black">
            <thead>
              <tr>
                <th className={`${grpBannerCust} min-w-[48px]`}>S.No.</th>
                <th colSpan={6} className={grpBannerCust}>
                  Customer Information
                </th>
                <th colSpan={6} className={grpBannerContact}>
                  Contact Details
                </th>
                <th colSpan={4} className="bg-[#7EC8E3] border border-gray-300 px-2 py-2 text-center text-xs font-semibold">
                  Sports Management Software Buying Drivers
                </th>
                <th colSpan={4} className="bg-[#9370DB] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-white">
                  Purchasing Behaviour Metrics
                </th>
                <th colSpan={4} className="bg-[#5FA87A] border border-gray-300 px-2 py-2 text-center text-xs font-semibold text-white">
                  Solution Requirements
                </th>
                <th className={`${grpBannerContact} min-w-[200px]`}>CMI Insights on Customer Benchmarking Summary (Potential Customers)</th>
              </tr>
              <tr>
                <th className={`${thCust} max-w-[40px]`}>S.No.</th>
                <th className={thCust}>Customer Name / Company Name</th>
                <th className={thCust}>Business Overview</th>
                <th className={thCust}>
                  Customer Type (Youth Sports Clubs / Leagues / Schools & Colleges / Sports Academies / Tournament Organizers /
                  Recreation Departments / Sports Facilities / Camps & Clinics / Governing Bodies / Multi-Sport Organizations)
                </th>
                <th className={thCust}>
                  Sports / Program Focus (Soccer / Baseball / Basketball / Football / Hockey / Volleyball / Lacrosse / Tennis /
                  Swimming / Multi-Sport / Camps & Clinics)
                </th>
                <th className={thCust}>Total Annual Revenue / Annual Operating Budget (US$ Million)</th>
                <th className={thCust}>Customer Size / Scale</th>
                <th className={thContact}>Key Contact Person</th>
                <th className={thContact}>Designation / Role</th>
                <th className={thContact}>Email Address</th>
                <th className={thContact}>Phone / WhatsApp Number</th>
                <th className={thContact}>LinkedIn Profile</th>
                <th className={thContact}>Website URL</th>
                <th className={thBuying}>Key Software Buying Criteria</th>
                <th className={thBuying}>Core Sports Administration Pain Points</th>
                <th className={thBuying}>Current Digital Maturity Level</th>
                <th className={thBuying}>User Base / Participant Volume</th>
                <th className={thPurchase}>
                  Key Buying Triggers (Registration Growth / Manual Admin Burden / Payment Collection Issues / Scheduling Complexity /
                  Tournament Expansion / Parent Communication Needs / Multi-Location Growth / Compliance Reporting)
                </th>
                <th className={thPurchase}>
                  Budget Ownership (Club Director / League Administrator / Athletic Director / Parks & Recreation Director / Operations Head /
                  Finance / IT)
                </th>
                <th className={thPurchase}>
                  Procurement Model (Direct Subscription / Annual SaaS Contract / Multi-Year License / Department Purchase / Board-Approved
                  Purchase / District Procurement / Reseller-Led)
                </th>
                <th className={thPurchase}>
                  Vendor Selection Criteria (Ease of Use / Registration & Payment Capability / Scheduling Strength / Mobile App /
                  Communication Tools / Reporting / Support / Pricing / Integration Capability)
                </th>
                <th className={thSolution}>
                  Preferred Engagement Type (Direct Vendor / Implementation Support / Managed Administration / Reseller / Hybrid)
                </th>
                <th className={thSolution}>Preferred Deployment Model (Cloud / Mobile App / Web-Based / Hybrid)</th>
                <th className={thSolution}>
                  Preferred Solution Type (Registration Management / Scheduling Software / Team Management / League Management / Tournament
                  Management / Facility Booking / Payment Processing / Communication Platform / Full Sports Management Suite)
                </th>
                <th className={thSolution}>
                  Integration Requirements (Payment Gateway / Website / Email & SMS / Mobile App / Background Checks / Accounting /
                  CRM / Facility Booking / Live Streaming / LMS)
                </th>
                <th className={thCmi}>Customer Benchmarking Summary (Potential Customers / Peer Group)</th>
              </tr>
            </thead>
            <tbody>
              {CMI_PROPOSITION_3_SAMPLE.map((r, idx) => (
                <tr key={r.sNo} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className={`${td} text-center`}>{r.sNo}</td>
                  <td className={td}>{r.customerName}</td>
                  <td className={td}>{r.businessOverview}</td>
                  <td className={td}>{r.customerType}</td>
                  <td className={td}>{r.sportProgramFocus}</td>
                  <td className={td}>{r.revenueBudgetUsdM}</td>
                  <td className={td}>{r.customerSizeScale}</td>
                  <td className={td}>{r.contactPerson}</td>
                  <td className={td}>{r.designationRole}</td>
                  <td className={`${td} text-blue-700`}>
                    <a href={`mailto:${r.email}`} className="hover:underline break-all">
                      {r.email}
                    </a>
                  </td>
                  <td className={td}>{r.phoneWhatsapp}</td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.linkedin.startsWith('http')
                          ? r.linkedin
                          : `https://${r.linkedin.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.linkedin}
                    </a>
                  </td>
                  <td className={`${td} text-blue-700`}>
                    <a
                      href={
                        r.websiteUrl.startsWith('http')
                          ? r.websiteUrl
                          : `https://${r.websiteUrl.replace(/^\/\//, '')}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline break-all"
                    >
                      {r.websiteUrl}
                    </a>
                  </td>
                  <td className={td}>{r.buyingCriteria}</td>
                  <td className={td}>{r.painPoints}</td>
                  <td className={td}>{r.digitalMaturity}</td>
                  <td className={td}>{r.userBaseVolume}</td>
                  <td className={td}>{r.buyingTriggers}</td>
                  <td className={td}>{r.budgetOwnership}</td>
                  <td className={td}>{r.procurementModel}</td>
                  <td className={td}>{r.vendorSelectionCriteria}</td>
                  <td className={td}>{r.preferredEngagement}</td>
                  <td className={td}>{r.preferredDeploymentModel}</td>
                  <td className={td}>{r.preferredSolutionType}</td>
                  <td className={td}>{r.integrationRequirements}</td>
                  <td className={td}>{r.benchmarkingSummary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PropositionShell>
    </div>
  )
}
