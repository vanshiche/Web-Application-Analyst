import React from 'react';
import { XCircle, AlertCircle, CheckCircle } from 'lucide-react';


interface VisualProofPanelProps {
  eliminatedEdges: any[];
  hasValidChains: boolean;
}

const VisualProofPanel: React.FC<VisualProofPanelProps> = ({ eliminatedEdges, hasValidChains }) => {
  const formatEdgeLabel = (edgeId: string) => {
    // Extract node label from edge ID
    const parts = edgeId.split('-');
    if (parts.length >= 2) {
      return parts[1];
    }
    return edgeId;
  };

  const getConstraintIcon = (passed: boolean) => (
    passed 
      ? <CheckCircle style={{ width: '14px', height: '14px', color: '#22c55e' }} />
      : <XCircle style={{ width: '14px', height: '14px', color: '#ef4444' }} />
  );

  const getConstraintStatus = (constraintData: any) => {
    const constraints = constraintData || {};
    return {
      dataFlow: constraints.data_flow !== false,
      executionOrder: constraints.execution_order !== false,
      privilege: constraints.privilege !== false
    };
  };

  if (hasValidChains) {
    return null; // Don't show if valid chains exist
  }

  return (
    <div style={{
      backgroundColor: '#FEF3C7',
      border: '1px solid #FDE68A',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <AlertCircle style={{ width: '24px', height: '24px', color: '#D97706' }} />
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#92400E' }}>
          Visual Proof: Why No Valid Chains Exist
        </h3>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ color: '#B45309', fontSize: '14px', marginBottom: '12px' }}>
          All potential exploit paths have been eliminated due to security constraint violations:
        </p>
        
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '8px', 
          padding: '16px',
          border: '1px solid #FDE68A'
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#92400E', marginBottom: '12px' }}>
            Attempted Paths:
          </h4>
          
          {eliminatedEdges.length === 0 ? (
            <p style={{ color: '#B45309', fontSize: '12px', fontStyle: 'italic' }}>
              No attempted paths found in current analysis.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {eliminatedEdges.map((edge, index) => {
                const constraintStatus = getConstraintStatus(edge.constraint_failed);
                
                return (
                  <div key={edge.id || index} style={{
                    backgroundColor: '#FEF9C3',
                    borderRadius: '6px',
                    padding: '12px',
                    border: '1px solid #FDE68A'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      marginBottom: '8px'
                    }}>
                      <span style={{ fontWeight: '500', color: '#92400E', fontSize: '13px' }}>
                        {formatEdgeLabel(edge.source || edge.from)} × {formatEdgeLabel(edge.target || edge.to)}
                      </span>
                      <XCircle style={{ width: '16px', height: '16px', color: '#DC2626' }} />
                    </div>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '11px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {getConstraintIcon(constraintStatus.dataFlow)}
                        <span style={{ color: constraintStatus.dataFlow ? '#22c55e' : '#DC2626' }}>
                          Data Flow
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {getConstraintIcon(constraintStatus.executionOrder)}
                        <span style={{ color: constraintStatus.executionOrder ? '#22c55e' : '#DC2626' }}>
                          Execution Order
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {getConstraintIcon(constraintStatus.privilege)}
                        <span style={{ color: constraintStatus.privilege ? '#22c55e' : '#DC2626' }}>
                          Privilege
                        </span>
                      </div>
                    </div>
                    
                    {edge.data?.reason && (
                      <div style={{
                        marginTop: '8px',
                        fontSize: '11px',
                        color: '#B45309',
                        fontStyle: 'italic',
                        borderTop: '1px solid #FDE68A',
                        paddingTop: '6px'
                      }}>
                        Reason: {edge.data.reason}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '16px',
        border: '1px solid #FDE68A'
      }}>
        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#92400E', marginBottom: '8px' }}>
          Final Graph State:
        </h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <XCircle style={{ width: '16px', height: '16px', color: '#DC2626' }} />
          <span style={{ color: '#DC2626', fontWeight: '500', fontSize: '13px' }}>
            No valid edges
          </span>
        </div>
        <p style={{ color: '#B45309', fontSize: '12px', marginTop: '8px' }}>
          All exploit chain attempts were blocked by security constraints, demonstrating the effectiveness 
          of the constraint-based path elimination system.
        </p>
      </div>
    </div>
  );
};

export default VisualProofPanel;
