import { Card, Placeholder } from "react-bootstrap";

function CardSkeleton() {
    return(
        <Card className="h-100">
                                    <Placeholder animation="glow">
                                      <div
                                        className="w-100 bg-secondary bg-opacity-25"
                                        style={{ height: "180px", borderTopLeftRadius: "0.375rem", borderTopRightRadius: "0.375rem" }}
                                      />
                                    </Placeholder>
        
                                    <Card.Body>
                                      <Placeholder as={Card.Title} animation="glow">
                                        <Placeholder xs={8} />
                                      </Placeholder>
        
                                      <Placeholder as={Card.Text} animation="glow">
                                        <Placeholder xs={6} />{" "}
                                        <Placeholder xs={4} />{" "}
                                        <Placeholder xs={5} />{" "}
                                        <Placeholder xs={7} />
                                      </Placeholder>
                                    </Card.Body>
                                  </Card>
    )
}
export default CardSkeleton;