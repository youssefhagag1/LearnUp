import React from 'react'
import { Card, Placeholder } from 'react-bootstrap'

function CourseCardSkeleton() {
  return (
    <Card className="border shadow-sm">
      <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Placeholder animation="glow" fluid style={{ width: '100%', height: '100%' }}>
                        <Placeholder xs={12} style={{ height: '100%' }} />
                      </Placeholder>
          </div>
      <Card.Body>
        <Placeholder as={Card.Title} animation="glow">
          <Placeholder xs={8} />
        </Placeholder>
        <Placeholder animation="glow">
          <Placeholder xs={12} />
          <Placeholder xs={10} />
        </Placeholder>
        <div className='d-flex my-2 justify-content-between'>
          <Placeholder animation="glow">
            <Placeholder xs={3} />
          </Placeholder>
          <Placeholder animation="glow">
            <Placeholder xs={2} />
          </Placeholder>
        </div>
        <div className='d-flex justify-content-between'>
          <Placeholder animation="glow">
            <Placeholder xs={4} />
          </Placeholder>
          <Placeholder animation="glow">
            <Placeholder xs={4} />
          </Placeholder>
        </div>
      </Card.Body>
    </Card>
  )
}

export default CourseCardSkeleton
