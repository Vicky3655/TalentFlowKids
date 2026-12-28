import React from 'react';
import {
  DesignSystemPlate,
  ParentGatedSettingsPlate,
  SharedAuthHubPlate,
  StudentDashboardsPlate,
} from './VectorPlatesA';
import {
  AccessibilityCalmToolsPlate,
  SecondaryMentorshipHubPlate,
  StimulationProfilesPlate,
  ToddlerActivitiesPlate,
} from './VectorPlatesB';

interface VectorPlateRendererProps {
  plateId: string;
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

export const VectorPlateRenderer: React.FC<VectorPlateRendererProps> = ({
  plateId,
  svgRef,
  className = 'w-full h-auto block',
}) => {
  switch (plateId) {
    case 'plate-design-system':
      return <DesignSystemPlate svgRef={svgRef} className={className} />;
    case 'plate-shared-auth-hub':
      return <SharedAuthHubPlate svgRef={svgRef} className={className} />;
    case 'plate-parent-gated-settings':
      return <ParentGatedSettingsPlate svgRef={svgRef} className={className} />;
    case 'plate-student-dashboards':
      return <StudentDashboardsPlate svgRef={svgRef} className={className} />;
    case 'plate-secondary-mentorship-hub':
      return <SecondaryMentorshipHubPlate svgRef={svgRef} className={className} />;
    case 'plate-stimulation-profiles':
      return <StimulationProfilesPlate svgRef={svgRef} className={className} />;
    case 'plate-toddler-activities':
      return <ToddlerActivitiesPlate svgRef={svgRef} className={className} />;
    case 'plate-accessibility-calm-tools':
      return <AccessibilityCalmToolsPlate svgRef={svgRef} className={className} />;
    default:
      return null;
  }
};
